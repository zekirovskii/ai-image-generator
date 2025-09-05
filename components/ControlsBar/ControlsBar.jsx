import styles from './ControlsBar.module.css';
import Select from '../Select/Select';
import Button from '../Button/Button';
import { MODELS } from '../../lib/models';
import { SIZE_OPTIONS } from '../../lib/sizeMap';

const IMAGE_COUNT_OPTIONS = [
  { value: '1', label: '1 Image' },
  { value: '2', label: '2 Images' },
  { value: '3', label: '3 Images' },
  { value: '4', label: '4 Images' }
];

export default function ControlsBar({ 
  model, 
  imageCount, 
  size, 
  onModelChange, 
  onImageCountChange, 
  onSizeChange, 
  onGenerate, 
  isGenerating = false 
}) {
  return (
    <div className={styles.controlsBar}>
      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <label className={styles.label}>Model</label>
          <Select
            options={MODELS.map(m => ({ value: m.id, label: m.name }))}
            value={model}
            onChange={(e) => onModelChange(e.target.value)}
            disabled={isGenerating}
          />
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label}>Images</label>
          <Select
            options={IMAGE_COUNT_OPTIONS}
            value={imageCount.toString()}
            onChange={(e) => onImageCountChange(parseInt(e.target.value))}
            disabled={isGenerating}
          />
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label}>Size</label>
          <Select
            options={SIZE_OPTIONS.map(s => ({ value: s.value, label: s.label }))}
            value={size}
            onChange={(e) => onSizeChange(e.target.value)}
            disabled={isGenerating}
          />
        </div>
      </div>

      <Button
        onClick={onGenerate}
        disabled={isGenerating}
        size="large"
        className={styles.generateButton}
      >
        {isGenerating ? (
          <>
            <div className={styles.spinner} />
            Generating...
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Generate
          </>
        )}
      </Button>
    </div>
  );
}
