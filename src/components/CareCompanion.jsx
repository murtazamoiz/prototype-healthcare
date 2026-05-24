import { useState, useRef, useEffect } from 'react';
import { callGemini } from '../services/gemini';
import { useApp } from '../context/AppContext';

const icons = {
  Home: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Calendar: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  AlertCircle: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  Send: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  )
};

const TypingIndicator = () => (
  <div style={{
    display: 'flex',
    gap: '4px',
    padding: '12px 16px',
    background: 'var(--color-companion-bg)',
    borderRadius: 'var(--radius-md)',
    borderBottomLeftRadius: '4px',
    width: 'fit-content',
    maxWidth: '80%'
  }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: 'var(--color-text-muted)',
          animation: 'typingDot 0.6s ease-in-out infinite',
          animationDelay: `${i * 0.2}s`
        }}
      />
    ))}
  </div>
);

const RecommendationCard = ({ action, explanation, onBookGP }) => {
  const { navigateToBook } = useApp();

  const config = {
    rest_and_monitor: {
      icon: icons.Home,
      label: 'Rest and Monitor',
      bgColor: 'var(--color-accent)',
      bgSubtle: '#E6F7F1'
    },
    book_gp_visit: {
      icon: icons.Calendar,
      label: 'Book a GP Visit',
      bgColor: 'var(--color-primary)',
      bgSubtle: 'var(--color-primary-dim)'
    },
    seek_urgent_care: {
      icon: icons.AlertCircle,
      label: 'Seek Urgent Care',
      bgColor: 'var(--color-danger)',
      bgSubtle: '#FDECEC'
    }
  };

  const item = config[action] || config.book_gp_visit;
  const IconComponent = item.icon;

  const handleBookClick = () => {
    if (action === 'book_gp_visit') {
      navigateToBook('General Medicine');
    }
  };

  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-5)',
      marginTop: 'var(--space-4)',
      boxShadow: 'var(--shadow-card)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 'var(--space-4)'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: item.bgSubtle,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: item.bgColor,
          flexShrink: 0
        }}>
          <IconComponent />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{
            fontSize: 'var(--text-md)',
            fontWeight: '600',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-2)'
          }}>
            {item.label}
          </h3>
          <p style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-text-secondary)',
            lineHeight: '1.5'
          }}>
            {explanation}
          </p>
        </div>
      </div>

      {action === 'book_gp_visit' && (
        <button
          onClick={handleBookClick}
          style={{
            marginTop: 'var(--space-4)',
            width: '100%',
            padding: '12px 24px',
            background: 'var(--color-surface)',
            border: '1.5px solid var(--color-primary)',
            borderRadius: 'var(--radius-pill)',
            color: 'var(--color-primary)',
            fontSize: 'var(--text-base)',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-2)'
          }}
        >
          <icons.Calendar />
          Book a GP Visit
        </button>
      )}

      {action === 'seek_urgent_care' && (
        <div style={{
          marginTop: 'var(--space-4)',
          padding: 'var(--space-4)',
          background: '#FDECEC',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            marginBottom: 'var(--space-2)'
          }}>
            If you're experiencing a medical emergency, please call:
          </p>
          <p style={{
            fontSize: 'var(--text-lg)',
            fontWeight: '600',
            color: 'var(--color-danger)'
          }}>
            044-2345-6789
          </p>
        </div>
      )}
    </div>
  );
};

const CareCompanion = ({ symptomData, onReset }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasReceivedFirstResponse, setHasReceivedFirstResponse] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const { patient } = useApp();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!hasReceivedFirstResponse) {
      setIsTyping(true);
      const timer = setTimeout(async () => {
        setIsTyping(false);
        const response = await callGemini(symptomData, []);
        setHasReceivedFirstResponse(true);

        if (response.fallback) {
          setMessages([{
            role: 'companion',
            content: response.message
          }]);
        } else if (response.isRecommendation) {
          setMessages([{
            role: 'companion',
            content: response.explanation,
            recommendation: {
              action: response.action,
              explanation: response.explanation
            }
          }]);
        } else {
          setMessages([{ role: 'companion', content: response.message }]);
        }
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [symptomData, hasReceivedFirstResponse]);

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    const conversationHistory = [
      ...messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await callGemini(symptomData, conversationHistory);
    setIsTyping(false);

    if (response.fallback) {
      setMessages(prev => [...prev, { role: 'companion', content: response.message }]);
    } else if (response.isRecommendation) {
      setMessages(prev => [...prev, {
        role: 'companion',
        content: response.explanation,
        recommendation: {
          action: response.action,
          explanation: response.explanation
        }
      }]);
    } else {
      setMessages(prev => [...prev, { role: 'companion', content: response.message }]);
    }
  };

  const lastMessage = messages[messages.length - 1];
  const showInput = !lastMessage?.recommendation;

  return (
    <div style={{
      padding: 'var(--space-6)',
      borderTop: '1px solid var(--color-border)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        marginBottom: 'var(--space-5)'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--color-companion-bg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-primary)'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
        </div>
        <div>
          <h2 style={{
            fontSize: 'var(--text-md)',
            fontWeight: '600',
            color: 'var(--color-text-primary)'
          }}>
            Care Companion
          </h2>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-muted)'
          }}>
            Your personal health assistant
          </p>
        </div>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)',
        marginBottom: 'var(--space-4)'
      }}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                maxWidth: '80%',
                background: msg.role === 'user'
                  ? 'var(--color-primary-dim)'
                  : 'var(--color-companion-bg)',
                color: 'var(--color-text-primary)',
                fontSize: 'var(--text-base)',
                lineHeight: '1.5',
                borderBottomRightRadius: msg.role === 'user' ? '4px' : 'var(--radius-md)',
                borderBottomLeftRadius: msg.role === 'user' ? 'var(--radius-md)' : '4px'
              }}
            >
              {msg.content}
            </div>

            {msg.recommendation && (
              <RecommendationCard
                action={msg.recommendation.action}
                explanation={msg.recommendation.explanation}
              />
            )}
          </div>
        ))}

        {isTyping && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {showInput && (
        <div style={{
          display: 'flex',
          gap: 'var(--space-3)',
          marginTop: 'var(--space-4)'
        }}>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your response..."
            style={{
              flex: 1,
              height: '48px',
              padding: '0 16px',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-pill)',
              fontSize: 'var(--text-base)',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: inputValue.trim() && !isTyping ? 'var(--color-primary)' : 'var(--color-border)',
              color: inputValue.trim() && !isTyping ? '#fff' : 'var(--color-text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: inputValue.trim() && !isTyping ? 'pointer' : 'default',
              transition: 'all 0.2s',
              border: 'none'
            }}
            aria-label="Send message"
          >
            <icons.Send />
          </button>
        </div>
      )}
    </div>
  );
};

export default CareCompanion;