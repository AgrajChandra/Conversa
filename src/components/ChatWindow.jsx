import React, { useEffect, useRef } from 'react';
import '../styles/App.css';
import '../styles/CustomElements.css';
import DoctorSuggestionPanel from './DoctorSuggestionPanel';
import conIcon1 from '../assets/con-icon1.gif';
import conIcon2 from '../assets/con-icon2.gif';
import conIcon3 from '../assets/con-icon3.gif';

const ChatWindow = ({ 
  messages, 
  doctorSuggestions, 
  showDoctorSuggestions, 
  onDoctorSuggestedSelect,
  selectedDoctorFromSuggestions 
}) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="homebody" style={{ position: 'relative', overflow: 'hidden', flex: 1 }}>
      {/* Removed decorative blur spots to keep area around icons clean */}

      <div style={{ 
        height: 'calc(100vh - 100px)', 
        overflowY: 'auto', 
        padding: '20px', 
        paddingBottom: showDoctorSuggestions ? '200px' : '120px',
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Dynamic Placeholder for Empty Chat */}
        {messages.length <= 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            minHeight: '400px',
            flexDirection: 'column',
            padding: '40px 20px'
          }}>
            {/* Brand and Slogan */}
            <div style={{
              textAlign: 'center',
              marginBottom: '52px'
            }}>
              <h1 style={{
                fontSize: '48px',
                fontWeight: '800',
                color: 'rgba(31,42,68,0.85)',
                margin: '0 0 10px 0',
                fontFamily: '"Figtree", sans-serif'
              }}>
                Conversa.
              </h1>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '700',
                color: 'rgba(47,68,208,0.85)',
                margin: '0 0 12px 0',
                fontFamily: '"Figtree", sans-serif'
              }}>
                Your AI Pilots in Action
              </h2>
              <p style={{
                fontSize: '16px',
                color: 'rgba(107,114,128,0.85)',
                margin: '0',
                fontFamily: '"Figtree", sans-serif'
              }}>
                Multiple Perspectives, One Destination, Infinite Possibilities
              </p>
            </div>

            {/* Three Feature Highlights */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'flex-start',
              width: '100%',
              maxWidth: '900px',
              gap: '40px',
              flexWrap: 'wrap',
              paddingTop: '8px'
            }}>
              {/* Left Feature */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                flex: '1',
                minWidth: '250px'
              }}>
                <div style={{
                  width: '72px',
                  height: '72px',
                  marginTop: '6px',
                  marginBottom: '16px',
                  borderRadius: '0px',
                  background: 'transparent',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={conIcon1} 
                    alt="Customer Goal-Driven" 
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'contain',
                      background: 'transparent'
                    }}
                  />
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'rgba(31,41,55,0.88)',
                  margin: '0 0 10px 0',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Customer Goal-Driven
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'rgba(107,114,128,0.88)',
                  margin: '0',
                  lineHeight: '1.5',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Every conversation purposefully moves towards achieving results
                </p>
              </div>

              {/* Middle Feature */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                flex: '1',
                minWidth: '250px'
              }}>
                <div style={{
                  width: '72px',
                  height: '72px',
                  marginTop: '6px',
                  marginBottom: '16px',
                  borderRadius: '0px',
                  background: 'transparent',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={conIcon2} 
                    alt="Agent Collaboration" 
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'contain',
                      background: 'transparent'
                    }}
                  />
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'rgba(31,41,55,0.88)',
                  margin: '0 0 10px 0',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Agent Collaboration
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'rgba(107,114,128,0.88)',
                  margin: '0',
                  lineHeight: '1.5',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Watch AI agents work together solving problems
                </p>
              </div>

              {/* Right Feature */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                flex: '1',
                minWidth: '250px'
              }}>
                <div style={{
                  width: '72px',
                  height: '72px',
                  marginTop: '6px',
                  marginBottom: '16px',
                  borderRadius: '0px',
                  background: 'transparent',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={conIcon3} 
                    alt="Smart Group Chat" 
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'contain',
                      background: 'transparent'
                    }}
                  />
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'rgba(31,41,55,0.88)',
                  margin: '0 0 10px 0',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Smart Group Chat
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'rgba(137, 148, 170, 0.88)',
                  margin: '0',
                  lineHeight: '1.5',
                  fontFamily: '"Figtree", sans-serif'
                }}>
                  Chat & discuss with role-based AI agents towards your goal
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="chat-window-conversa" style={{ 
          display: messages.length > 1 ? 'block' : 'none' 
        }}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`chat-message ${message.sender}`}
            >
              <div className="figtfont">
                {message.text}
              </div>
              {message.timestamp && (
                <div style={{ 
                  fontSize: '11px', 
                  opacity: 0.7, 
                  marginTop: '8px',
                  color: message.sender === 'user' ? 'rgba(255,255,255,0.7)' : 'rgba(52,40,101,0.7)'
                }}>
                  {message.timestamp}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Doctor Suggestion Panel */}
      {showDoctorSuggestions && (
        <DoctorSuggestionPanel 
          doctors={doctorSuggestions}
          onDoctorSelect={onDoctorSuggestedSelect}
          selectedDoctorId={selectedDoctorFromSuggestions}
        />
      )}
    </div>
  );
};

export default ChatWindow;