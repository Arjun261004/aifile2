import React, { useState } from 'react';
import { ArrowLeft, FileText, FileImage, FileCode, Trash2, Download, Eye, Search, Grid, List, FolderOpen, Cloud, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FileStoragePage = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample uploaded files data
  const [uploadedFiles] = useState([
    {
      id: 1,
      name: "Machine Learning Fundamentals.pdf",
      type: "pdf",
      size: "2.4 MB",
      uploadDate: "2024-01-15",
      lastModified: "2024-01-15",
      category: "study",
      tags: ["ML", "AI", "fundamentals"],
      description: "Comprehensive guide to machine learning basics and concepts"
    },
    {
      id: 2,
      name: "Neural Networks Deep Dive.docx",
      type: "doc",
      size: "1.8 MB",
      uploadDate: "2024-01-14",
      lastModified: "2024-01-14",
      category: "study",
      tags: ["neural networks", "deep learning"],
      description: "Advanced neural network architectures and implementations"
    },
    {
      id: 3,
      name: "Study Notes - Computer Vision.jpg",
      type: "image",
      size: "3.2 MB",
      uploadDate: "2024-01-13",
      lastModified: "2024-01-13",
      category: "notes",
      tags: ["computer vision", "image processing"],
      description: "Visual notes on computer vision concepts"
    },
    {
      id: 4,
      name: "Python Code Examples.py",
      type: "code",
      size: "0.8 MB",
      uploadDate: "2024-01-12",
      lastModified: "2024-01-12",
      category: "code",
      tags: ["python", "examples", "tutorial"],
      description: "Practical Python examples for ML implementation"
    },
    {
      id: 5,
      name: "Research Paper - AI Ethics.pdf",
      type: "pdf",
      size: "4.1 MB",
      uploadDate: "2024-01-11",
      lastModified: "2024-01-11",
      category: "research",
      tags: ["ethics", "AI", "research"],
      description: "Academic paper on ethical considerations in AI"
    },
    {
      id: 6,
      name: "Study Schedule Template.xlsx",
      type: "excel",
      size: "0.5 MB",
      uploadDate: "2024-01-10",
      lastModified: "2024-01-10",
      category: "templates",
      tags: ["schedule", "planning", "template"],
      description: "Excel template for organizing study schedules"
    }
  ]);

  const categories = [
    { id: 'all', name: 'All Files', count: uploadedFiles.length },
    { id: 'study', name: 'Study Materials', count: uploadedFiles.filter(f => f.category === 'study').length },
    { id: 'notes', name: 'Notes', count: uploadedFiles.filter(f => f.category === 'notes').length },
    { id: 'code', name: 'Code Files', count: uploadedFiles.filter(f => f.category === 'code').length },
    { id: 'research', name: 'Research', count: uploadedFiles.filter(f => f.category === 'research').length },
    { id: 'templates', name: 'Templates', count: uploadedFiles.filter(f => f.category === 'templates').length }
  ];

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'doc': return <FileText className="w-8 h-8 text-blue-500" />;
      case 'image': return <FileImage className="w-8 h-8 text-green-500" />;
      case 'code': return <FileCode className="w-8 h-8 text-purple-500" />;
      case 'excel': return <FileText className="w-8 h-8 text-green-600" />;
      default: return <FileText className="w-8 h-8 text-gray-500" />;
    }
  };

  const getFileTypeColor = (type) => {
    switch (type) {
      case 'pdf': return 'border-red-500/30 bg-red-500/10';
      case 'doc': return 'border-blue-500/30 bg-blue-500/10';
      case 'image': return 'border-green-500/30 bg-green-500/10';
      case 'code': return 'border-purple-500/30 bg-purple-500/10';
      case 'excel': return 'border-green-600/30 bg-green-600/10';
      default: return 'border-gray-500/30 bg-gray-500/10';
    }
  };

  const filteredFiles = uploadedFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || file.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleFileAction = (action, file) => {
    switch (action) {
      case 'view':
        alert(`Opening ${file.name}`);
        break;
      case 'download':
        alert(`Downloading ${file.name}`);
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${file.name}?`)) {
          alert(`Deleted ${file.name}`);
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-black-primary">
      {/* Header */}
      <div className="bg-black-secondary border-b border-charcoal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/upload')}
              className="flex items-center space-x-2 text-silver hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Upload</span>
            </button>
            <h1 className="text-2xl font-bold text-gold">File Storage - Utopia</h1>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Subtle Gradient Bar */}
      <div className="h-1 bg-gradient-to-r from-gold/30 via-gold/20 to-transparent"></div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Your Uploaded Files</h2>
              <p className="text-silver">Manage and organize your study materials</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-gold text-black px-4 py-2 rounded-lg hover:bg-gold-light transition-colors">
                <Cloud className="w-4 h-4 mr-2 inline" />
                Upload New File
              </button>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-black-secondary rounded-lg p-4 border border-charcoal/30">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-silver w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search files by name, description, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-black-tertiary border border-charcoal/30 rounded-lg text-white placeholder-silver focus:outline-none focus:border-gold/50"
                />
              </div>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-black-tertiary border border-charcoal/30 rounded-lg text-white focus:outline-none focus:border-gold/50"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>

              {/* View Mode Toggle */}
              <div className="flex bg-black-tertiary rounded-lg border border-charcoal/30">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 rounded-l-lg transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-gold text-black' 
                      : 'text-silver hover:text-white'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 rounded-r-lg transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-gold text-black' 
                      : 'text-silver hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Files Display */}
        {viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFiles.map((file) => (
              <div key={file.id} className="bg-black-secondary rounded-lg border border-charcoal/30 hover:border-gold/30 transition-all duration-300 group">
                {/* File Header */}
                <div className={`p-4 border-b border-charcoal/30 ${getFileTypeColor(file.type)}`}>
                  <div className="flex items-center justify-between mb-3">
                    {getFileIcon(file.type)}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleFileAction('view', file)}
                        className="p-1 text-silver hover:text-gold transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleFileAction('download', file)}
                        className="p-1 text-silver hover:text-gold transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleFileAction('delete', file)}
                        className="p-1 text-silver hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1 truncate">{file.name}</h3>
                  <p className="text-silver text-xs">{file.size}</p>
                </div>

                {/* File Details */}
                <div className="p-4">
                  <p className="text-silver text-sm mb-3 line-clamp-2">{file.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {file.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-black-tertiary text-xs text-silver rounded border border-charcoal/30">
                        {tag}
                      </span>
                    ))}
                    {file.tags.length > 3 && (
                      <span className="px-2 py-1 bg-black-tertiary text-xs text-silver rounded border border-charcoal/30">
                        +{file.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="space-y-2 text-xs text-silver">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Uploaded
                      </span>
                      <span>{file.uploadDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        Modified
                      </span>
                      <span>{file.lastModified}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-black-secondary rounded-lg border border-charcoal/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black-tertiary border-b border-charcoal/30">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-silver uppercase tracking-wider">File</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-silver uppercase tracking-wider">Size</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-silver uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-silver uppercase tracking-wider">Upload Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-silver uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/30">
                  {filteredFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-black-tertiary/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            {getFileIcon(file.type)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">{file.name}</div>
                            <div className="text-sm text-silver">{file.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-silver">{file.size}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${getFileTypeColor(file.type)}`}>
                          {file.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-silver">{file.uploadDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleFileAction('view', file)}
                            className="text-silver hover:text-gold transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleFileAction('download', file)}
                            className="text-silver hover:text-gold transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleFileAction('delete', file)}
                            className="text-silver hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <FolderOpen className="w-16 h-16 text-silver mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No files found</h3>
            <p className="text-silver">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileStoragePage;
