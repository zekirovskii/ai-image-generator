import styles from './ImageGrid.module.css';

export default function ImageGrid({ images = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className={styles.skeleton}>
            <div className={styles.skeletonContent} />
          </div>
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21,15 16,10 5,21"/>
          </svg>
        </div>
        <h3 className={styles.emptyTitle}>No images generated yet</h3>
        <p className={styles.emptyDescription}>
          Enter a prompt and click generate to create your first AI image
        </p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {images.map((image) => (
        <div key={image.id} className={styles.imageContainer}>
          <img
            src={image.dataUrl}
            alt={image.prompt}
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.imageOverlay}>
            <button
              className={styles.downloadButton}
              onClick={() => {
                const link = document.createElement('a');
                link.href = image.dataUrl;
                link.download = `ai-image-${image.id}.png`;
                link.click();
              }}
              title="Download image"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
