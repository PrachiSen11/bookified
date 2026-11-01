'use client';

import { useEffect, useRef } from 'react';
import { Mic } from 'lucide-react';
import { Messages } from '@/types';

interface TranscriptProps {
  messages: Messages[];
  currentMessage: string;
  currentUserMessage: string;
}

const Transcript = ({ messages, currentMessage, currentUserMessage }: TranscriptProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentMessage, currentUserMessage]);

  const isEmpty = messages.length === 0 && !currentMessage && !currentUserMessage;

  if (isEmpty) {
    return (
      <section className="transcript-container min-h-[400px]" aria-label="Conversation transcript">
        <div className="transcript-empty">
          <Mic className="mb-4 size-12 text-[#212a3b]" aria-hidden="true" />
          <h2 className="transcript-empty-text">No conversation yet</h2>
          <p className="transcript-empty-hint">
            Click the mic button above to start talking
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="transcript-container min-h-[400px]" aria-label="Conversation transcript">
      <div ref={scrollRef} className="transcript-messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`transcript-message ${
              message.role === 'user' ? 'transcript-message-user' : 'transcript-message-assistant'
            }`}
          >
            <div
              className={`transcript-bubble ${
                message.role === 'user' ? 'transcript-bubble-user' : 'transcript-bubble-assistant'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {currentUserMessage && (
          <div className="transcript-message transcript-message-user">
            <div className="transcript-bubble transcript-bubble-user">
              {currentUserMessage}
              <span className="transcript-cursor" aria-hidden="true" />
            </div>
          </div>
        )}

        {currentMessage && (
          <div className="transcript-message transcript-message-assistant">
            <div className="transcript-bubble transcript-bubble-assistant">
              {currentMessage}
              <span className="transcript-cursor" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Transcript;