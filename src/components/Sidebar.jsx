import React, { useMemo, useState } from 'react';
import '../styles/NavigationsStyles.css';
import conIcon3 from '../assets/con-icon3.gif'; 

const Sidebar = ({ chatHistory, onChatSelect, selectedChatId, onNewChat, onDeleteChat }) => {
  const handleNewChatClick = () => {
    console.log('New Chat button clicked!'); // Debug log
    if (onNewChat) {
      onNewChat();
    } else {
      console.error('onNewChat function not provided!');
    }
  };

  const handleDeleteChat = (chatId, event) => {
    event.stopPropagation(); // Prevent triggering chat selection
    console.log('Delete chat clicked for:', chatId);
    if (onDeleteChat) {
      onDeleteChat(chatId);
    } else {
      console.error('onDeleteChat function not provided!');
    }
  };

  const [query, setQuery] = useState('');
  const filteredChats = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chatHistory;
    return chatHistory.filter(c => (c.title || '').toLowerCase().includes(q));
  }, [chatHistory, query]);

  return (
    <nav className="sidebar">
      <div className="gpt-sidebar">
        <div className="gpt-sidebar-top">
          <button className="gpt-new-btn" onClick={handleNewChatClick}>New chat</button>
          <button className="gpt-nav-btn" onClick={handleNewChatClick}>
            <span className="gpt-nav-ico">🔍</span>
            Search chats
          </button>
          <button className="gpt-nav-btn">
            <span className="gpt-nav-ico">📚</span>
            Library
          </button>
        </div>

        <div className="gpt-search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chats"
            className="gpt-search-input"
          />
        </div>

        <div className="gpt-section-title">Chats</div>
        <div className="gpt-chat-list">
          {filteredChats.map((chat) => (
            <div key={chat.id} className="gpt-chat-row">
              <button
                className={`gpt-chat-item ${selectedChatId === chat.id ? 'active' : ''}`}
                onClick={() => onChatSelect(chat.id)}
                title={chat.title}
              >
                <img src={conIcon3} alt="Chat" className="gpt-chat-icon" />
                <span className="gpt-chat-title">{chat.title}</span>
              </button>
              <button
                className="gpt-chat-del"
                onClick={(e) => handleDeleteChat(chat.id, e)}
                title="Delete"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;