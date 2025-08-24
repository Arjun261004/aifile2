import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AIFeaturesSection from './components/AIFeaturesSection';
import Footer from './components/Footer';
import UploadPage from './components/UploadPage';
import StudyPage from './components/StudyPage';
import FileStoragePage from './components/FileStoragePage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black-primary">
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <>
              <Header />
              <HeroSection />
              <AIFeaturesSection />
              <Footer />
            </>
          } />
          
          {/* Upload Page */}
          <Route path="/upload" element={<UploadPage />} />
          
          {/* Study Page */}
          <Route path="/study" element={<StudyPage />} />

          {/* File Storage Page */}
          <Route path="/storage" element={<FileStoragePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 