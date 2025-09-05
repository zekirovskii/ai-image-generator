'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PromptForm from '../components/PromptForm/PromptForm';
import ControlsBar from '../components/ControlsBar/ControlsBar';
import ImageGrid from '../components/ImageGrid/ImageGrid';
import { DEFAULT_MODEL } from '../lib/models';
import { DEFAULT_SIZE } from '../lib/sizeMap';

export default function Home() {
  const [prompt, setPrompt] = useState("A witch's cottage in fall with magic herbs in the garden");
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [imageCount, setImageCount] = useState(4);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [images, setImages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme preference from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Check system preference
      setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  // Update theme class on body when theme changes
  useEffect(() => {
    document.body.className = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    setError('');
    setImages([]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          model,
          imageCount,
          size,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate images');
      }

      setImages(data.images || []);
    } catch (err) {
      setError(err.message);
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRandomPrompt = (randomPrompt) => {
    setPrompt(randomPrompt);
  };

  return (
    <div className={`${styles.container} ${isDarkMode ? styles.dark : styles.light}`}>
      <div className={styles.content}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h1 className={styles.title}>AI Image Generator</h1>
          </div>
          <button 
            className={styles.themeToggle} 
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
        </header>

        {/* Main Content */}
        <main className={styles.main}>
          <div className={styles.card}>
            {/* Prompt Input */}
            <div className={styles.section}>
              <PromptForm
                value={prompt}
                onChange={setPrompt}
                onRandomPrompt={handleRandomPrompt}
                disabled={isGenerating}
              />
            </div>

            {/* Controls */}
            <div className={styles.section}>
              <ControlsBar
                model={model}
                imageCount={imageCount}
                size={size}
                onModelChange={setModel}
                onImageCountChange={setImageCount}
                onSizeChange={setSize}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className={styles.error}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                {error}
              </div>
            )}

            {/* Image Grid */}
            <ImageGrid images={images} isLoading={isGenerating} />
          </div>
        </main>
      </div>
    </div>
  );
}
