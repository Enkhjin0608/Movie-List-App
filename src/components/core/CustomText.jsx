import './CustomText.css';

export default function CustomText({ children, size = 'medium', color = 'text' }) {
  return <span className={`custom-text custom-text-${size} custom-text-${color}`}>{children}</span>;
}
