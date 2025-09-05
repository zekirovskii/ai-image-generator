import { useState } from 'react';
import styles from './PromptForm.module.css';
import IconButton from '../IconButton/IconButton';
import { getRandomPrompt } from '../../lib/prompts';

export default function PromptForm({ 
  value, 
  onChange, 
  onRandomPrompt,
  disabled = false 
}) {
  const [isFocused, setIsFocused] = useState(false);

  const handleRandomPrompt = () => {
    const randomPrompt = getRandomPrompt();
    onChange(randomPrompt);
    if (onRandomPrompt) {
      onRandomPrompt(randomPrompt);
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.inputContainer} ${isFocused ? styles.focused : ''}`}>
        <textarea
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Describe the image you want to generate..."
          disabled={disabled}
          rows={3}
        />
        <div className={styles.actions}>
          <IconButton
            onClick={handleRandomPrompt}
            disabled={disabled}
            variant="secondary"
            size="small"
            title="Random prompt"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <path d="M8 8h8M8 12h8M8 16h5"/>
            </svg>
          </IconButton>
        </div>
      </div>
    </div>
  );
}
