import styles from './IconButton.module.css';

export default function IconButton({ 
  children, 
  onClick, 
  disabled = false,
  variant = 'primary',
  size = 'medium',
  className = '',
  ...props 
}) {
  const buttonClasses = [
    styles.iconButton,
    styles[variant],
    styles[size],
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
