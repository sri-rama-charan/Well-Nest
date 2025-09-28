import React, { useState } from 'react';

const AIChatSupport = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your mental wellness assistant. How can I help you today?",
      sender: 'ai'
    }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Mock AI response function - replace with actual AI integration
  const getAIResponse = async (message) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock responses based on keywords
    if (message.toLowerCase().includes('anxious') || message.toLowerCase().includes('anxiety')) {
      return "It's normal to feel anxious sometimes. Here are some coping strategies that might help:\n1. Try deep breathing exercises\n2. Practice mindfulness\n3. Take a short walk\nWould you like to learn more about any of these techniques?";
    }
    if (message.toLowerCase().includes('stress')) {
      return "I understand that you're feeling stressed. Let's work on managing that together. Would you like to:\n1. Learn quick stress relief techniques\n2. Talk about what's causing your stress\n3. Connect with a counselor";
    }
    return "I hear you. Would you like to talk more about how you're feeling? Remember, our counselors are also available if you'd prefer to speak with a professional.";
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user'
    };
    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Get and add AI response
    const aiResponse = await getAIResponse(newMessage);
    const aiMessage = {
      id: messages.length + 2,
      text: aiResponse,
      sender: 'ai'
    };
    setMessages(prev => [...prev, aiMessage]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg flex-1 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="bg-blue-600 text-white px-6 py-4">
          <h2 className="text-xl font-semibold">AI Wellness Assistant</h2>
          <p className="text-sm opacity-90">
            Get immediate support and coping strategies
          </p>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}
              >
                <p className="whitespace-pre-line">{message.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="border-t p-4">
          <div className="flex space-x-4">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message here..."
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Send
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            *For immediate crisis support, please contact emergency services or use our crisis helpline.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChatSupport;