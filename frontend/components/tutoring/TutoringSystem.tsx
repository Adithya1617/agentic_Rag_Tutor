"use client";
import { useEffect, useState } from "react";
import LearningModule from "./LearningModule";
import PDFUploader from "./PDFUploader";
import StudentProfile from "./StudentProfile";
import SubjectSelector from "./SubjectSelector";
import TutoringChat from "./TutoringChat";

// Define the subjects and topics
const subjects = [
  {
    id: "math",
    name: "Mathematics",
    topics: ["Algebra", "Calculus", "Geometry", "Statistics"]
  },
  {
    id: "science",
    name: "Science",
    topics: ["Physics", "Chemistry", "Biology", "Earth Science"]
  },
  {
    id: "cs",
    name: "Computer Science",
    topics: ["Programming Basics", "Data Structures", "Algorithms", "Web Development"]
  },
  {
    id: "lang",
    name: "Languages",
    topics: ["English Grammar", "Vocabulary", "Reading Comprehension", "Writing"]
  }
];

export default function TutoringSystem() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [learningLevel, setLearningLevel] = useState("beginner"); // beginner, intermediate, advanced
  const [learningStyle, setLearningStyle] = useState("visual"); // visual, auditory, reading/writing, kinesthetic
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [showPdfUploader, setShowPdfUploader] = useState(false);

  // When the subject or topic changes, add a system message to the chat history
  useEffect(() => {
    if (selectedSubject && selectedTopic) {
      const subject = subjects.find(s => s.id === selectedSubject);
      const topicName = subject?.topics.find((t, i) => i.toString() === selectedTopic);
      
      setChatHistory([
        {
          role: "system", 
          content: `You are now learning ${topicName} in ${subject?.name}. Your learning level is ${learningLevel} and your preferred learning style is ${learningStyle}.`
        },
        {
          role: "assistant",
          content: `I'm your AI tutor for ${topicName} in ${subject?.name}. Based on your ${learningLevel} level and ${learningStyle} learning style, I'll adapt my teaching approach. What would you like to learn about today?`
        }
      ]);
    }
  }, [selectedSubject, selectedTopic, learningLevel, learningStyle]);

  const handleUploadSuccess = (result: any) => {
    // You can process the upload result here if needed
    console.log("Upload successful:", result);
    
    // Add a message to the chat history about the uploaded textbook
    if (chatHistory.length > 0) {
      const newMessage = {
        role: "assistant",
        content: "I've processed your textbook! You can now ask questions about its content. The knowledge from your uploaded materials will be used to provide more tailored responses."
      };
      setChatHistory(prev => [...prev, newMessage]);
    }
    
    // Hide the uploader after successful upload
    setShowPdfUploader(false);
  };

  return (
    <div className="flex flex-col space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <StudentProfile 
            learningLevel={learningLevel}
            setLearningLevel={setLearningLevel}
            learningStyle={learningStyle}
            setLearningStyle={setLearningStyle}
          />
          
          <div className="mt-4">
            <button
              onClick={() => setShowPdfUploader(!showPdfUploader)}
              className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {showPdfUploader ? "Hide PDF Uploader" : "Upload Textbook (PDF)"}
            </button>
          </div>
          
          {showPdfUploader && (
            <div className="mt-4">
              <PDFUploader 
                onUploadSuccess={handleUploadSuccess}
                defaultSubject={selectedSubject}
              />
            </div>
          )}
        </div>
        
        <div className="md:col-span-2">
          <SubjectSelector 
            subjects={subjects}
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
            selectedTopic={selectedTopic}
            setSelectedTopic={setSelectedTopic}
          />
        </div>
      </div>
      
      {selectedSubject && selectedTopic && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <LearningModule 
              subject={subjects.find(s => s.id === selectedSubject)}
              topicIndex={parseInt(selectedTopic)}
              learningLevel={learningLevel}
            />
          </div>
          
          <div className="md:col-span-2">
            <TutoringChat 
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              selectedSubject={selectedSubject}
              selectedTopic={selectedTopic}
              learningLevel={learningLevel}
              learningStyle={learningStyle}
            />
          </div>
        </div>
      )}
    </div>
  );
}
