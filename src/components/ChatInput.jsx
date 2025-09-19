import React, { useState } from 'react';
import '../styles/App.css';
import '../styles/CustomElements.css';
import '../styles/Buttons.css';

const ChatInput = ({ onSendMessage, onFileUpload, disabled }) => {
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSend = () => {
    if (message.trim() || selectedFile) {
      onSendMessage(message.trim(), selectedFile);
      setMessage('');
      setSelectedFile(null);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (file) {
      onFileUpload(file);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ position: 'relative', zIndex: 1000, padding: '20px', background: 'transparent' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Left: + Add Button (separate circle) */}
        <div style={{ position: 'relative' }}>
          <input
            type="file"
            id="file-upload"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
          />
          <label
            htmlFor="file-upload"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#6b6b6b',
              fontSize: '22px',
              fontWeight: 500,
              transition: 'box-shadow 0.2s ease, transform 0.2s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'scale(1.03)'; }}
            onMouseOut={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            +
          </label>
          {selectedFile && (
            <div style={{
              position: 'absolute',
              top: '-26px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(0,0,0,0.85)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '6px',
              fontSize: '10px',
              whiteSpace: 'nowrap'
            }}>
              {selectedFile.name}
            </div>
          )}
        </div>

        {/* Middle: Main floating input container */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: '#FFFFFF',
          borderRadius: '9999px',
          boxShadow: '0 6px 24px rgba(10, 10, 30, 0.08)',
          padding: '10px 12px 10px 16px',
          gap: '10px',
          flex: 1,
          border: '1px solid rgba(0,0,0,0.04)'
        }}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message"
            disabled={disabled}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: '#0f172a',
              fontSize: '16px',
              fontFamily: 'Figtree, sans-serif',
              padding: '8px 6px'
            }}
            className="figtfont"
          />

          {/* Right: Circular Send Icon Button inside container */}
          <button
            onClick={handleSend}
            disabled={disabled || (!message.trim() && !selectedFile)}
            aria-label="Send message"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              background: disabled || (!message.trim() && !selectedFile) ? 'rgba(79, 70, 229, 0.45)' : '#4f46e5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: disabled || (!message.trim() && !selectedFile) ? 'not-allowed' : 'pointer',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              boxShadow: disabled || (!message.trim() && !selectedFile) ? 'none' : '0 8px 16px rgba(79,70,229,0.35)'
            }}
            onMouseDown={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.4 20.6L21 12L3.4 3.4L3 10L15 12L3 14L3.4 20.6Z" fill="white"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;