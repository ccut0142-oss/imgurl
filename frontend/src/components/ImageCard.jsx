import React, { useState } from 'react';
import { Copy, Check, Trash2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const ImageCard = ({ image, onDelete }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(image.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="image-card glass"
    >
      <div className="preview-container">
        <img src={image.url} alt="Uploaded" loading="lazy" />
        <div className="overlay">
          <button className="icon-btn" onClick={() => window.open(image.url, '_blank')}>
            <ExternalLink size={18} />
          </button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(image.publicId)}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <div className="card-footer">
        <div className="url-container">
          <span className="url-text">{image.url}</span>
        </div>
        <button 
          className={`copy-btn ${copied ? 'copied' : ''}`} 
          onClick={copyToClipboard}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? 'Copied' : 'Copy URL'}</span>
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .image-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.3s ease;
        }
        .image-card:hover {
          transform: translateY(-5px);
        }
        .preview-container {
          position: relative;
          aspect-ratio: 16/9;
          background: var(--surface-elevated);
          overflow: hidden;
        }
        .preview-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .image-card:hover .preview-container img {
          transform: scale(1.1);
        }
        .overlay {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          display: flex;
          gap: 0.5rem;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .preview-container:hover .overlay {
          opacity: 1;
        }
        .icon-btn {
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          border: none;
          color: white;
          padding: 8px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .icon-btn:hover {
          background: rgba(0, 0, 0, 0.8);
          transform: scale(1.1);
        }
        .delete-btn:hover {
          background: #ef4444;
        }
        .card-footer {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .url-container {
          background: var(--bg-color);
          padding: 0.5rem;
          border-radius: 8px;
          border: 1px solid var(--border-color);
          overflow: hidden;
        }
        .url-text {
          font-family: monospace;
          font-size: 0.75rem;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
        }
        .copy-btn {
          width: 100%;
          padding: 0.6rem;
          border: 1px solid var(--border-color);
          background: var(--surface-elevated);
          color: var(--text-primary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .copy-btn:hover {
          background: var(--bg-color);
          border-color: #6366f1;
          color: #6366f1;
        }
        .copy-btn.copied {
          background: #ecfdf5;
          border-color: #10b981;
          color: #059669;
        }
        [data-theme='dark'] .copy-btn.copied {
          background: rgba(16, 185, 129, 0.1);
          border-color: #10b981;
          color: #10b981;
        }
      `}} />
    </motion.div>
  );
};

export default ImageCard;
