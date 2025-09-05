import styles from './Select.module.css';

export default function Select({ 
  options = [], 
  value, 
  onChange, 
  placeholder = 'Select an option',
  className = '',
  ...props 
}) {
  const selectClasses = [
    styles.select,
    className
  ].filter(Boolean).join(' ');

  return (
    <select
      className={selectClasses}
      value={value}
      onChange={onChange}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
