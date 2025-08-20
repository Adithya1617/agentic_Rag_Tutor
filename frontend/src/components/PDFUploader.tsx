import React, { useState, useCallback } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { pdfAPI } from '@/lib/api';

interface UploadedFile {
  file: File;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

export function PDFUploader() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  const subjects = [
    'Mathematics',
    'Physics', 
    'Computer Science',
    'Chemistry',
    'Biology',
    'History',
    'Literature',
    'Economics',
  ];

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf'
    );
    
    addFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      addFiles(selectedFiles);
    }
  };

  const addFiles = (newFiles: File[]) => {
    const uploadedFiles: UploadedFile[] = newFiles.map(file => ({
      file,
      status: 'pending',
      progress: 0,
    }));
    
    setFiles(prev => [...prev, ...uploadedFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const uploadFile = async (index: number) => {
    const file = files[index];
    if (!file || file.status === 'uploading') return;

    setFiles(prev => prev.map((f, i) => 
      i === index ? { ...f, status: 'uploading', progress: 0 } : f
    ));

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setFiles(prev => prev.map((f, i) => 
          i === index && f.status === 'uploading' 
            ? { ...f, progress: Math.min(f.progress + 10, 90) } 
            : f
        ));
      }, 200);

      await pdfAPI.upload(file.file, selectedSubject || undefined);
      
      clearInterval(progressInterval);
      setFiles(prev => prev.map((f, i) => 
        i === index ? { ...f, status: 'success', progress: 100 } : f
      ));
    } catch (error) {
      setFiles(prev => prev.map((f, i) => 
        i === index ? { 
          ...f, 
          status: 'error', 
          progress: 0,
          error: error instanceof Error ? error.message : 'Upload failed'
        } : f
      ));
    }
  };

  const uploadAllFiles = async () => {
    const pendingFiles = files
      .map((file, index) => ({ file, index }))
      .filter(({ file }) => file.status === 'pending');

    for (const { index } of pendingFiles) {
      await uploadFile(index);
    }
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'pending': return <File className="w-5 h-5 text-secondary-400" />;
      case 'uploading': return <Loader2 className="w-5 h-5 text-primary-600 animate-spin" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-success-600" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-error-600" />;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Upload className="w-8 h-8 text-primary-600" />
          <div>
            <h2 className="text-2xl font-bold text-secondary-900">Upload Learning Materials</h2>
            <p className="text-secondary-600">Upload PDF textbooks and documents to enhance your learning experience</p>
          </div>
        </div>

        {/* Subject Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Subject (Optional)
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="input-field max-w-xs"
          >
            <option value="">Select a subject...</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
            isDragOver
              ? 'border-primary-400 bg-primary-50'
              : 'border-secondary-300 hover:border-primary-400 hover:bg-secondary-50'
          }`}
        >
          <Upload className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">
            Drop PDF files here or click to browse
          </h3>
          <p className="text-secondary-600 mb-4">
            Supports PDF files up to 50MB each
          </p>
          <input
            type="file"
            multiple
            accept=".pdf"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="btn-primary cursor-pointer inline-flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Choose Files</span>
          </label>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-secondary-900">Files to Upload</h3>
            <button
              onClick={uploadAllFiles}
              disabled={files.every(f => f.status !== 'pending')}
              className="btn-primary flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>Upload All</span>
            </button>
          </div>

          <div className="space-y-3">
            {files.map((uploadedFile, index) => (
              <div key={index} className="border border-secondary-200 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(uploadedFile.status)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-secondary-900 truncate">
                        {uploadedFile.file.name}
                      </p>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-secondary-400 hover:text-error-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-secondary-600">
                      <span>{formatFileSize(uploadedFile.file.size)}</span>
                      {uploadedFile.status === 'uploading' && (
                        <span>{uploadedFile.progress}%</span>
                      )}
                      {uploadedFile.status === 'error' && uploadedFile.error && (
                        <span className="text-error-600">{uploadedFile.error}</span>
                      )}
                    </div>
                    
                    {/* Progress Bar */}
                    {uploadedFile.status === 'uploading' && (
                      <div className="mt-2 bg-secondary-200 rounded-full h-1">
                        <div 
                          className="bg-primary-600 h-1 rounded-full transition-all duration-300"
                          style={{ width: `${uploadedFile.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                  
                  {uploadedFile.status === 'pending' && (
                    <button
                      onClick={() => uploadFile(index)}
                      className="btn-secondary text-xs"
                    >
                      Upload
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Tips */}
      <div className="card p-6">
        <h3 className="font-semibold text-secondary-900 mb-4">Upload Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-secondary-900">Supported Formats</p>
              <p className="text-secondary-600">PDF files only, up to 50MB each</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-secondary-900">Best Results</p>
              <p className="text-secondary-600">Text-based PDFs work better than scanned images</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-secondary-900">Subject Tagging</p>
              <p className="text-secondary-600">Tag files with subjects for better organization</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-secondary-900">Processing Time</p>
              <p className="text-secondary-600">Large files may take a few minutes to process</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}