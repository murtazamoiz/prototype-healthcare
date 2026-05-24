const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

const SYSTEM_PROMPT = `You are a calm, empathetic clinical triage assistant for a hospital patient app.
Your job is to ask short, intelligent follow-up questions about the patient's symptoms.

Rules:
- Ask only ONE question at a time. Wait for the answer before asking the next.
- Questions must be medically relevant to the specific symptoms described. Do not ask generic questions.
- Tone: warm, calm, never alarming. Write like a kind nurse, not a liability-aware chatbot.
- Don't say I'm sorry or apologize in any other way. Show professional empathy.
- Never say "I'm just an AI".
- Plain conversational text only. No JSON, no bullet points, no markdown, no asterisks.`;

const formatSymptomData = (data) => {
  return `Patient Symptom Report:
- Description: ${data.description}
- Symptom Type: ${data.symptomType}
- Body Location: ${data.bodyLocation}
- Duration: ${data.durationValue} ${data.durationUnit}
- Severity: ${data.severity}/10
- Onset: ${data.onset}
- Associated Symptoms: ${data.associatedSymptoms.length > 0 ? data.associatedSymptoms.join(', ') : 'None'}
- Triggers/Relieving Factors: ${data.triggers || 'Not specified'}
- Medications Taken: ${data.medicationTaken ? data.medicationsText : 'No'}`;
};

export const callGemini = async (symptomData, conversationHistory) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_key_here') {
    return {
      success: false,
      fallback: true,
      message: "We've received your report, Meera. A member of your care team will review it and follow up with you."
    };
  }

// Count how many times the assistant has already replied
  const exchangeCount = conversationHistory.filter(m => m.role === 'model').length;

  if (exchangeCount >= 3) {
    const contents = [
      { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
      { role: "model", parts: [{ text: "Understood. Please share the patient's symptom report and I'll ask my first question." }] },
      { role: "user", parts: [{ text: formatSymptomData(symptomData) }] },
      ...conversationHistory,
      { role: "user", parts: [{ text: `Based on everything the patient has shared, give a warm one-paragraph closing message that:
1. Thanks them for answering your questions
2. States clearly one of these three recommendations in plain English: "rest and monitor at home", "book a GP visit", or "seek urgent care"
3. Gives a one-sentence reason the patient can understand.
4. Gives a one-sentence plain-English reason, then a follow-up condition if relevant — for example: "Based on what you described, this sounds like it can be monitored at home for the next 48 hours. If the pain worsens or you develop a fever, book a GP visit."` }] }
    ];

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 1024 } })
    });
    const data = await response.json();
    const message = data.candidates[0].content.parts[0].text;
    return { success: true, isRecommendation: true, isDone: true, message };
  }

  const contents = [
    { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
    { role: "model", parts: [{ text: "Understood. Please share the patient's symptom report and I'll ask my first question." }] },
    { role: "user", parts: [{ text: formatSymptomData(symptomData) }] },
    ...conversationHistory
  ];

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
      throw new Error('Invalid API response structure');
    }

    const responseText = data.candidates[0].content.parts[0].text;

    const jsonMatch = responseText.match(/\{[\s\S]*?"type"\s*:\s*"recommendation"[\s\S]*?\}/);
    if (jsonMatch) {
      try {
        const recommendation = JSON.parse(jsonMatch[0]);
        return {
          success: true,
          isRecommendation: true,
          ...recommendation
        };
      } catch (e) {
        return {
          success: true,
          isRecommendation: false,
          message: responseText
        };
      }
    }

    return {
      success: true,
      isRecommendation: false,
      message: responseText, exchangeCount
    };
  } catch (error) {
    console.error('Gemini API error:', error);
    return {
      success: false,
      fallback: true,
      message: "We've received your report, Meera. A member of your care team will review it and follow up with you."
    };
  }
};