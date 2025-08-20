"use client";
import axios from "axios";
import { useState } from "react";

interface PDFUploaderProps {
  onUploadSuccess?: (result: any) => void;
  defaultSubject?: string;
}

export default function PDFUploader({ onUploadSuccess, defaultSubject }: PDFUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [subject, setSubject] = useState(defaultSubject || "");
  
  const subjects = [
    { id: "mathematics", name: "Mathematics" },
    { id: "science", name: "Science" },
    { id: "computer_science", name: "Computer Science" },
    { id: "languages", name: "Languages" },
    { id: "history", name: "History" },
    { id: "geography", name: "Geography" },
    { id: "economics", name: "Economics" },
    { id: "business", name: "Business" },
    { id: "arts", name: "Arts" },
    { id: "music", name: "Music" },
    { id: "physical_education", name: "Physical Education" },
    { id: "other", name: "Other" }
  ];
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileList = Array.from(e.target.files);
      const pdfFiles = fileList.filter(file => file.type === "application/pdf");
      
      if (pdfFiles.length !== fileList.length) {
        setError("Only PDF files are allowed");
      } else {
        setError(null);
        setFiles(pdfFiles);
      }
    }
  };
  
  const handleSubjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSubject(e.target.value);
  };
  
  const handleUpload = async () => {
    if (files.length === 0) {
      setError("Please select at least one PDF file");
      return;
    }
    
    setUploading(true);
    setError(null);
    setUploadResult(null);
    
    try {
      const formData = new FormData();
      
      if (files.length === 1) {
        // Single file upload
        formData.append("file", files[0]);
        if (subject) {
          formData.append("subject", subject);
        }
        
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/pdfs/upload-pdf/`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        
        setUploadResult(response.data);
        if (onUploadSuccess) {
          onUploadSuccess(response.data);
        }
      } else {
        // Multiple file upload
        files.forEach(file => {
          formData.append("files", file);
        });
        
        if (subject) {
          formData.append("subject", subject);
        }
        
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/pdfs/upload-multiple-pdfs/`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        
        setUploadResult(response.data);
        if (onUploadSuccess) {
          onUploadSuccess(response.data);
        }
      }
    } catch (err: any) {
      console.error("Error uploading PDF:", err);
      setError(err.response?.data?.detail || "Error uploading PDF");
    } finally {
      setUploading(false);
    }
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Upload Textbooks (PDF)</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Subject Category
        </label>
        <select
          value={subject}
          onChange={handleSubjectChange}
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select a subject (optional)</option>
          {subjects.map(subj => (
            <option key={subj.id} value={subj.id}>
              {subj.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Select PDF Files
        </label>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
              </svg>
              <p className="text-sm text-gray-500">
                Drag & drop PDF files here, or click to browse
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {files.length > 0
                  ? `${files.length} file${files.length > 1 ? "s" : ""} selected`
                  : "Only PDF files are supported"}
              </p>
            </div>
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="application/pdf"
              multiple
              disabled={uploading}
            />
          </label>
        </div>
      </div>
      
      {files.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Files:</h3>
          <ul className="text-sm text-gray-600 list-disc pl-5">
            {files.map((file, index) => (
              <li key={index}>
                {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <button
        onClick={handleUpload}
        disabled={uploading || files.length === 0}
        className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-indigo-300"
      >
        {uploading ? "Uploading..." : "Upload PDF"}
      </button>
      
      {uploadResult && (
        <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-md">
          {uploadResult.status === "success" || (uploadResult.results && uploadResult.results.some((r: any) => r.status === "success")) ? (
            <>
              <h3 className="font-medium mb-2">Upload Successful!</h3>
              {uploadResult.results ? (
                <ul className="list-disc pl-5 text-sm">
                  {uploadResult.results.map((result: any, index: number) => (
                    <li key={index}>
                      {result.filename}: {result.status === "success" ? "✅ Success" : `❌ ${result.message}`}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm">{uploadResult.message}</p>
              )}
            </>
          ) : (
            <>
              <h3 className="font-medium mb-2">Upload Failed</h3>
              <p className="text-sm">{uploadResult.message}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
