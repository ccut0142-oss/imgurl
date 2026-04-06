import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UploadZone = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    addFiles(selectedFiles);
  };

  const addFiles = (newFiles) => {
    const validImages = newFiles.filter(file => 
      ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)
    );
    setFiles(prev => [...prev, ...validImages]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUploadAll = async () => {
    if (files.length === 0) return;
    onUpload(files);
    setFiles([]);
  };

  return (
    <div className="upload-container animate-in">
      <div 
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="inner-content">
          <div className="icon-wrapper">
            <Upload size={32} />
          </div>
          <h3>Drop your images here</h3>
          <p>Support JPEG, PNG, WEBP, GIF (Max 5MB per file)</p>
          <input 
            type="file" 
            multiple 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            style={{ display: 'none' }}
          />
          <button className="btn btn-secondary">Select Files</button>
        </div>
      </div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="file-preview-list"
          >
            <div className="list-header">
              <span>{files.length} images selected</span>
              <button className="btn btn-primary btn-sm" onClick={handleUploadAll}>
                Upload All
              </button>
            </div>
            {files.map((file, idx) => (
              <motion.div 
                key={`${file.name}-${idx}`} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="file-item"
              >
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                <button className="remove-btn" onClick={(e) => { e.stopPropagation(); removeFile(idx); }}>
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .upload-container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }
        .drop-zone {
          border: 2px dashed var(--border-color);
          border-radius: var(--border-radius-lg);
          padding: 3rem 2rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background: var(--surface);
          position: relative;
          overflow: hidden;
        }
        .drop-zone.dragging {
          border-color: #6366f1;
          background: rgba(99, 102, 241, 0.05);
          transform: scale(1.02);
        }
        .icon-wrapper {
          width: 64px;
          height: 64px;
          background: var(--surface-elevated);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: #6366f1;
          box-shadow: var(--shadow);
        }
        h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        .file-preview-list {
          margin-top: 1.5rem;
          background: var(--surface);
          border-radius: var(--border-radius);
          padding: 1rem;
          border: 1px solid var(--border-color);
        }
        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          font-weight: 600;
        }
        .btn-sm {
          padding: 0.4rem 1rem;
          font-size: 0.875rem;
        }
        .file-item {
          display: flex;
          align-items: center;
          padding: 0.75rem;
          background: var(--surface-elevated);
          margin-bottom: 0.5rem;
          border-radius: 8px;
          gap: 1rem;
          font-size: 0.9rem;
        }
        .file-name {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .file-size {
          color: var(--text-secondary);
        }
        .remove-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s;
        }
        .remove-btn:hover {
          color: #ef4444;
        }
      `}} />
    </div>
  );
};

export default UploadZone;
