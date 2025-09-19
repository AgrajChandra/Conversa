import React, { useState, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import DoctorSuggestionPanel from '../components/DoctorSuggestionPanel';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';
import '../App.css'; // Main layout styles
import '../components/DoctorSuggestionPanel.css'; // Styles for the new panel

const MedicalAIChat = () => {
  // Your state and handler functions are correct and remain unchanged.
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: 'Chest Pain Analysis' },
    { id: 2, title: 'Blood Test Results' },
    { id: 3, title: 'Medication Review' },
    { id: 4, title: 'Diabetes Consultation' }
  ]);

  const [doctorRoster] = useState([
    { id: 1, name: 'Dr. Sarah Chen', specialty: 'Cardiologist', initials: 'SC' },
    { id: 2, name: 'Dr. Michael Torres', specialty: 'Neurologist', initials: 'MT' },
    { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Endocrinologist', initials: 'ER' },
    { id: 4, name: 'Dr. James Wilson', specialty: 'Oncologist', initials: 'JW' },
    { id: 5, name: 'Dr. Lisa Park', specialty: 'Radiologist', initials: 'LP' }
  ]);

  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I\'m your AI medical assistant. I can help analyze your medical reports, answer health questions, and connect you with specialist doctors. How can I assist you today?', timestamp: new Date().toLocaleTimeString() }
  ]);

  const [selectedChatId, setSelectedChatId] = useState(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [showDoctorSuggestions, setShowDoctorSuggestions] = useState(false);
  const [selectedDoctorFromSuggestions, setSelectedDoctorFromSuggestions] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const doctorSuggestions = [
    { id: 1, name: 'Dr. Sarah Chen', specialty: 'Cardiologist', matchPercentage: 95 },
    { id: 2, name: 'Dr. Michael Torres', specialty: 'Neurologist', matchPercentage: 88 }
  ];

  const handleNewChat = useCallback(() => {
    console.log('Creating new chat...');
    
    // Save the current chat if there are messages beyond the initial welcome message
    if (messages.length > 1) {
      // Find the first user message to use as title
      const firstUserMessage = messages.find(msg => msg.sender === 'user');
      let chatTitle = 'New Chat';
      
      if (firstUserMessage) {
        // Use first 30 characters of user message as title
        chatTitle = firstUserMessage.text.length > 30 
          ? firstUserMessage.text.substring(0, 30) + '...'
          : firstUserMessage.text;
      } else {
        // Generate title with timestamp if no user message
        const timestamp = new Date().toLocaleTimeString();
        chatTitle = `Chat from ${timestamp}`;
      }
      
      // Create new chat entry
      const newChatId = Math.max(...chatHistory.map(chat => chat.id), 0) + 1;
      const newChat = {
        id: newChatId,
        title: chatTitle,
        messages: messages,
        timestamp: new Date().toISOString()
      };
      
      // Add to chat history
      setChatHistory(prev => [newChat, ...prev]);
      console.log('Previous chat saved:', chatTitle);
    }
    
    // Start fresh chat
    setMessages([
      { 
        id: 1, 
        sender: 'ai', 
        text: 'Hello! I\'m your AI medical assistant. I can help analyze your medical reports, answer health questions, and connect you with specialist doctors. How can I assist you today?', 
        timestamp: new Date().toLocaleTimeString() 
      }
    ]);
    
    // Reset all selections
    setSelectedChatId(null);
    setSelectedDoctorId(null);
    setShowDoctorSuggestions(false);
    setSelectedDoctorFromSuggestions(null);
    
    console.log('New chat created successfully!');
  }, [messages, chatHistory]);

  const handleDeleteChat = useCallback((chatId) => {
    console.log('Deleting chat:', chatId);
    setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
    
    // If the deleted chat was selected, clear selection
    if (selectedChatId === chatId) {
      setSelectedChatId(null);
      setMessages([
        { id: 1, sender: 'ai', text: 'Hello! I\'m your AI medical assistant. I can help analyze your medical reports, answer health questions, and connect you with specialist doctors. How can I assist you today?', timestamp: new Date().toLocaleTimeString() }
      ]);
    }
    console.log('Chat deleted successfully!');
  }, [selectedChatId]);

  const handleSendMessage = useCallback((messageText, file) => {
    // This function's logic is correct and remains unchanged.
  }, []);

  const handleFileUpload = useCallback((file) => { console.log('File uploaded:', file.name); }, []);
  const handleChatSelect = useCallback((chatId) => { 
    console.log('Selecting chat:', chatId);
    setSelectedChatId(chatId);
    
    // Find the selected chat and load its messages
    const selectedChat = chatHistory.find(chat => chat.id === chatId);
    if (selectedChat && selectedChat.messages) {
      setMessages(selectedChat.messages);
      console.log('Loaded messages for chat:', selectedChat.title);
    } else {
      // Fallback to default message if no messages found
      setMessages([
        { id: 1, sender: 'ai', text: 'Hello! I\'m your AI medical assistant. I can help analyze your medical reports, answer health questions, and connect you with specialist doctors. How can I assist you today?', timestamp: new Date().toLocaleTimeString() }
      ]);
    }
  }, [chatHistory]);

  const handleDoctorSelect = useCallback((doctorId) => {
    setSelectedDoctorId(doctorId);
    
    // Handle default general physician
    if (doctorId === 'default-general') {
      const doctorMessage = { id: Date.now(), sender: 'ai', text: `You've selected Dr. General Practitioner, a General Medicine specialist. What would you like to discuss?`, timestamp: new Date().toLocaleTimeString() };
      setMessages(prev => [...prev, doctorMessage]);
      return;
    }
    
    // Handle other doctors from the roster
    const selectedDoctor = doctorRoster.find(d => d.id === doctorId);
    if (selectedDoctor) {
      const doctorMessage = { id: Date.now(), sender: 'ai', text: `You've selected ${selectedDoctor.name}, a ${selectedDoctor.specialty}. What would you like to discuss?`, timestamp: new Date().toLocaleTimeString() };
      setMessages(prev => [...prev, doctorMessage]);
    }
  }, [doctorRoster]);

  const handleDoctorSuggestedSelect = useCallback((doctorId) => {
    // This function's logic is correct and remains unchanged.
  }, [doctorSuggestions]);

  return (
    <div className="app-container">
      <Sidebar
        chatHistory={chatHistory}
        onChatSelect={handleChatSelect}
        selectedChatId={selectedChatId}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
      />
      
      <main className="main-content">
        <DoctorSuggestionPanel 
          doctors={doctorRoster} 
          onDoctorSelect={handleDoctorSelect}
          selectedDoctorId={selectedDoctorId}
        />
        
        <div className="chat-area">
          <ChatWindow
            messages={messages}
            doctorSuggestions={doctorSuggestions}
            showDoctorSuggestions={showDoctorSuggestions}
            onDoctorSuggestedSelect={handleDoctorSuggestedSelect}
            selectedDoctorFromSuggestions={selectedDoctorFromSuggestions}
          />
          <ChatInput
            onSendMessage={handleSendMessage}
            onFileUpload={handleFileUpload}
            disabled={isProcessing}
          />
        </div>
      </main>
    </div>
  );
};

export default MedicalAIChat;