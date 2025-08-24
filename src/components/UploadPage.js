import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Clock, Trash2, ArrowLeft, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UploadPage = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFileUpload(files);
  };

  const handleFileUpload = (files) => {
    const newUploadingFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      status: 'uploading',
      progress: 0
    }));

    setUploadingFiles(prev => [...prev, ...newUploadingFiles]);

    // Simulate upload progress
    newUploadingFiles.forEach((file, index) => {
      const interval = setInterval(() => {
        setUploadingFiles(prev => prev.map(f => 
          f.id === file.id 
            ? { ...f, progress: Math.min(f.progress + Math.random() * 30, 100) }
            : f
        ));
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setUploadingFiles(prev => prev.map(f => 
          f.id === file.id 
            ? { ...f, status: 'uploaded', progress: 100 }
            : f
        ));
        
        // Move to uploaded files after a delay
        setTimeout(() => {
          setUploadingFiles(prev => prev.filter(f => f.id !== file.id));
          setUploadedFiles(prev => [...prev, file]);
        }, 1000);
      }, 2000 + index * 500);
    });
  };

  const removeFile = (fileId) => {
    setUploadingFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleContinueToStudy = () => {
    if (uploadedFiles.length > 0) {
      navigate('/study', { state: { files: uploadedFiles } });
    }
  };

  return (
    <div className="min-h-screen bg-black-primary">
      {/* Header */}
      <div className="bg-black-secondary border-b border-charcoal/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-silver hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <h1 className="text-2xl font-bold gradient-text">Upload Your Materials</h1>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Gradient Bar */}
      <div className="h-1 bg-gradient-to-r from-ruby via-amethyst to-emerald"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Upload Your Study Materials
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Drag and drop your documents, PDFs, or images. Our AI will analyze and transform them into interactive learning experiences.
          </p>
        </div>

        {/* Upload Area */}
        <div className="max-w-4xl mx-auto mb-12">
          <div
            className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
              isDragOver 
                ? 'border-gold bg-gold/10 shadow-gold' 
                : 'border-charcoal/50 bg-black-tertiary/50 hover:border-emerald/50 hover:bg-black-tertiary/70'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {/* S3 Icon with elegant styling */}
            <div className="w-24 h-24 bg-gradient-to-r from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold">
              <Upload className="w-12 h-12 text-black" />
            </div>
            
            <h3 className="text-2xl font-semibold text-white mb-4">
              Drop files here or click to browse
            </h3>
            <p className="text-silver mb-6">
              Supports PDF, DOC, TXT, JPG, PNG up to 50MB
            </p>
            
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              id="file-input"
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
            />
            <label
              htmlFor="file-input"
              className="btn-primary cursor-pointer inline-block"
            >
              Choose Files
            </label>

            {/* AWS S3 Security Info */}
            <div className="mt-8 p-4 bg-black-secondary/80 rounded-lg border border-emerald/20">
              <div className="flex items-center justify-center text-emerald mb-2">
                <div className="w-2 h-2 bg-emerald rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium">AWS S3 Secure Storage</span>
              </div>
              <p className="text-silver text-sm">
                Your files are encrypted and stored securely in Amazon S3 with enterprise-grade security
              </p>
            </div>
          </div>
        </div>

        {/* Uploading Files */}
        {uploadingFiles.length > 0 && (
          <div className="max-w-4xl mx-auto mb-8">
            <h3 className="text-xl font-semibold text-white mb-6">Uploading Files...</h3>
            <div className="space-y-4">
              {uploadingFiles.map((file) => (
                <div key={file.id} className="luxury-card p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <FileText className="w-6 h-6 text-sapphire" />
                      <div>
                        <p className="text-white font-medium">{file.name}</p>
                        <p className="text-silver text-sm">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {file.status === 'uploading' ? (
                        <Clock className="w-5 h-5 text-gold animate-spin" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-emerald" />
                      )}
                      <button
                        onClick={() => removeFile(file.id)}
                        className="text-ruby hover:text-ruby-light transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-charcoal/30 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-gold to-emerald h-2 rounded-full transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-silver mt-1">
                      <span>{file.status === 'uploading' ? 'Uploading...' : 'Complete'}</span>
                      <span>{Math.round(file.progress)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-xl font-semibold text-white mb-6">Uploaded Files</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="luxury-card p-4 rounded-lg group hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald to-emerald-light rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{file.name}</p>
                      <p className="text-silver text-sm">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-charcoal/30">
                    <div className="flex items-center text-sapphire text-sm">
                      <div className="w-2 h-2 bg-sapphire rounded-full mr-2 animate-pulse"></div>
                      Ready for AI processing
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Button */}
            <div className="text-center">
              <button 
                onClick={handleContinueToStudy}
                className="btn-primary text-lg px-8 py-4 text-xl shadow-gold hover:shadow-emerald mr-4"
              >
                <Brain className="w-6 h-6 mr-2 inline" />
                Continue to Study
              </button>
              
              <button 
                onClick={() => navigate('/storage')}
                className="btn-secondary text-lg px-8 py-4 text-xl"
              >
                <FileText className="w-6 h-6 mr-2 inline" />
                View All Files
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadPage;
