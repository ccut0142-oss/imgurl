import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import UploadZone from './components/UploadZone';
import ImageCard from './components/ImageCard';
import { Copy, Plus, Trash2, LayoutGrid, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [uploadedImages, setUploadedImages] = useState(() => {
    const saved = localStorage.getItem('uploaded_images');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Dynamic API URL for deployment
  const API_URL = import.meta.env.VITE_API_URL || '/api';

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
  const [showCopyAllSuccess, setShowCopyAllSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('uploaded_images', JSON.stringify(uploadedImages));
  }, [uploadedImages]);

  const handleUpload = async (files) => {
    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    const formData = new FormData();
    files.forEach(file => formData.append('images', file));

    try {
      const response = await axios.post(`${API_URL}/upload`, formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(progress);
        },
      });

      if (response.data.success) {
        setUploadedImages(prev => [...response.data.images, ...prev]);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload images. Please try again.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (publicId) => {
    try {
      const id = publicId.split('/').pop(); // Extract actual ID if folder is included
      await axios.delete(`${API_URL}/upload/${id}`);
      setUploadedImages(prev => prev.filter(img => img.publicId !== publicId));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const copyAllUrls = () => {
    const urls = uploadedImages.map(img => img.url).join('\n');
    navigator.clipboard.writeText(urls);
    setShowCopyAllSuccess(true);
    setTimeout(() => setShowCopyAllSuccess(false), 3000);
  };

  const clearHistory = () => {
    if (window.confirm('Clear all upload history? This will not delete images from the cloud.')) {
      setUploadedImages([]);
    }
  };

  return (
    <ThemeProvider>
      <div className="app-container">
        <Navbar />
        
        <header className="hero animate-in">
          <h1>Effortless Image Hosting</h1>
          <p className="subtitle">Upload multiple images and get direct public URLs instantly.</p>
        </header>

        <main>
          <UploadZone onUpload={handleUpload} />

          {isUploading && (
            <div className="upload-progress-container animate-in">
              <div className="progress-bar-bg">
                <motion.div 
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="progress-text">Uploading images... {uploadProgress}%</p>
            </div>
          )}

          {error && (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="error-message glass"
             >
               {error}
             </motion.div>
          )}

          <section className="gallery-section">
            <div className="section-header">
              <div className="header-title">
                <LayoutGrid size={20} />
                <h2>Your Uploads</h2>
              </div>
              {uploadedImages.length > 0 && (
                <div className="header-actions">
                  <button className="btn btn-secondary btn-sm" onClick={copyAllUrls}>
                    {showCopyAllSuccess ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                    <span>{showCopyAllSuccess ? 'All URLs Copied' : 'Copy All URLs'}</span>
                  </button>
                  <button className="btn btn-secondary btn-sm delete-all" onClick={clearHistory}>
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>

            {uploadedImages.length === 0 ? (
              <div className="empty-state glass animate-in">
                <p>No images uploaded yet. Start by dropping some files above!</p>
              </div>
            ) : (
              <motion.div layout className="grid">
                <AnimatePresence>
                  {uploadedImages.map((image) => (
                    <ImageCard 
                      key={image.publicId} 
                      image={image} 
                      onDelete={handleDelete} 
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>
        </main>

        <style dangerouslySetInnerHTML={{ __html: `
          .hero {
            text-align: center;
            margin-bottom: 3rem;
          }
          .upload-progress-container {
            margin: 2rem auto;
            max-width: 600px;
          }
          .progress-bar-bg {
            height: 8px;
            background: var(--surface-elevated);
            border-radius: 4px;
            overflow: hidden;
            border: 1px solid var(--border-color);
          }
          .progress-bar-fill {
            height: 100%;
            background: var(--primary);
            border-radius: 4px;
          }
          .progress-text {
            text-align: center;
            font-size: 0.875rem;
            margin-top: 0.5rem;
            color: var(--text-secondary);
            font-weight: 500;
          }
          .error-message {
            margin: 2rem auto;
            max-width: 600px;
            padding: 1rem;
            background: rgba(239, 68, 68, 0.1);
            color: #ef4444;
            border: 1px solid rgba(239, 68, 68, 0.2);
            text-align: center;
            border-radius: var(--border-radius);
          }
          .gallery-section {
            margin-top: 5rem;
          }
          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
          }
          .header-title {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .header-title h2 {
            font-size: 1.25rem;
            font-weight: 700;
          }
          .header-actions {
            display: flex;
            gap: 0.75rem;
          }
          .delete-all:hover {
            color: #ef4444;
            border-color: #ef4444;
          }
          .empty-state {
            padding: 4rem 2rem;
            text-align: center;
            color: var(--text-secondary);
            font-style: italic;
          }
          @media (max-width: 768px) {
            .section-header {
              flex-direction: column;
              align-items: flex-start;
              gap: 1rem;
            }
            .header-actions {
              width: 100%;
            }
            .header-actions .btn {
              flex: 1;
            }
          }
        `}} />
      </div>
    </ThemeProvider>
  );
};

export default App;
