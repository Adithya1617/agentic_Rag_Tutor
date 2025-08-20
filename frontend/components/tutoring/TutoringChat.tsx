"use client";
import axios from "axios";
import { useEffect, useRef, useState } from "react";

interface TutoringChatProps {
  chatHistory: Array<{role: string, content: string}>;
  setChatHistory: React.Dispatch<React.SetStateAction<Array<{role: string, content: string}>>>;
  selectedSubject: string;
  selectedTopic: string;
  learningLevel: string;
  learningStyle: string;
}

export default function TutoringChat({
  chatHistory,
  setChatHistory,
  selectedSubject,
  selectedTopic,
  learningLevel,
  learningStyle
}: TutoringChatProps) {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Scroll to bottom whenever chat history changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);
  
  const sendMessage = async () => {
    if (!message.trim()) return;
    
    // Add user message to chat history
    const userMessage = { role: "user", content: message };
    setChatHistory((prev) => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);
    
    try {
      // Create context with learning profile and subject/topic
      const subjectName = selectedSubject;
      const topicName = selectedTopic;
      
      // Send message to backend with context
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/chat/`,
        { 
          message: message,
          context: {
            subject: subjectName,
            topic: topicName,
            level: learningLevel,
            style: learningStyle,
            history: chatHistory.filter(msg => msg.role !== "system") // Don't send system messages
          }
        }
      );
      
      // Add assistant response to chat history
      const assistantMessage = { 
        role: "assistant", 
        content: response.data.answer 
      };
      setChatHistory((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error in tutoring chat:", error);
      // Add error message
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm sorry, I encountered an error. Please try again."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md flex flex-col h-[600px]">
      <div className="p-4 bg-indigo-600 text-white rounded-t-lg">
        <h2 className="text-xl font-semibold">AI Tutor Chat</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory
          .filter(msg => msg.role !== "system") // Don't show system messages
          .map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg max-w-[80%] ${
                msg.role === "user"
                  ? "bg-indigo-100 ml-auto"
                  : "bg-gray-100"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          ))}
        
        {isLoading && (
          <div className="p-3 rounded-lg max-w-[80%] bg-gray-100">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef}></div>
      </div>
      
      <div className="p-4 border-t">
        <div className="flex">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask your tutor a question..."
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={isLoading}
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !message.trim()}
            className="bg-indigo-600 text-white px-4 py-2 rounded-r-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-indigo-300"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
