'use client';

import { useState } from 'react';
import { Surface } from '@/components/ui';

/**
 * Conversation Area Section (UI ONLY)
 *
 * Chat-style UI with pre-filled sample messages.
 * Non-functional - visual preview only.
 * Clear note that conversations are simulated.
 */

// BACKEND TODO: Human concierge messaging
// - Implement real-time messaging
// - Route to available concierge agents
// - Store conversation history securely

interface Message {
  id: string;
  type: 'user' | 'concierge';
  content: string;
}

const sampleMessages: Message[] = [
  {
    id: '1',
    type: 'concierge',
    content: 'Hello! I\'m here if you have any questions about styling, fit, or your wardrobe. How can I help?',
  },
  {
    id: '2',
    type: 'user',
    content: 'Can you help me decide between these two coats?',
  },
  {
    id: '3',
    type: 'concierge',
    content: 'Of course! I\'d be happy to help. Could you share which coats you\'re considering? I can look at how each might work with your existing wardrobe.',
  },
];

const suggestedQuestions = [
  'Can you help me decide between these?',
  'Does this work for an evening event?',
  'What would pair well with this?',
];

export function ConversationArea() {
  const [inputValue, setInputValue] = useState('');

  return (
    <section>
      <h2
        className="text-2xl font-medium mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
      >
        Start a conversation
      </h2>
      <p
        className="text-sm mb-6"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-tertiary)',
        }}
      >
        When you're ready, we're here
      </p>

      <Surface variant="default" padding="none" radius="lg" className="overflow-hidden">
        {/* Demo Notice */}
        <div
          className="px-4 py-3 flex items-center gap-2"
          style={{
            backgroundColor: 'var(--surface-secondary)',
            borderBottom: '1px solid var(--border-secondary)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: 'var(--text-muted)' }}>
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 5V8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.75" fill="currentColor" />
          </svg>
          <p
            className="text-xs"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            This is a preview. Conversations are simulated.
          </p>
        </div>

        {/* Messages Area */}
        <div
          className="p-4 space-y-4 min-h-[280px] max-h-[400px] overflow-y-auto"
          style={{ backgroundColor: 'var(--surface-elevated)' }}
        >
          {sampleMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className="max-w-[80%] px-4 py-3 rounded-2xl"
                style={{
                  backgroundColor: message.type === 'user'
                    ? 'var(--color-noir)'
                    : 'var(--surface-secondary)',
                  color: message.type === 'user'
                    ? 'var(--text-inverse)'
                    : 'var(--text-primary)',
                  borderBottomRightRadius: message.type === 'user' ? '4px' : '16px',
                  borderBottomLeftRadius: message.type === 'concierge' ? '4px' : '16px',
                }}
              >
                <p
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-body)',
                    lineHeight: 1.5,
                  }}
                >
                  {message.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Questions */}
        <div
          className="px-4 py-3"
          style={{ borderTop: '1px solid var(--border-secondary)' }}
        >
          <p
            className="text-xs mb-2"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
            }}
          >
            Suggested questions
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInputValue(question)}
                className="px-3 py-1.5 rounded-full text-xs transition-all duration-200"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div
          className="p-4 flex gap-3"
          style={{
            backgroundColor: 'var(--surface-secondary)',
            borderTop: '1px solid var(--border-secondary)',
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-lg text-sm outline-none"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-body)',
              border: '1px solid var(--border-primary)',
            }}
          />
          <button
            disabled
            className="px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              backgroundColor: 'var(--surface-tertiary)',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              cursor: 'not-allowed',
            }}
          >
            Send
          </button>
        </div>
      </Surface>
    </section>
  );
}
