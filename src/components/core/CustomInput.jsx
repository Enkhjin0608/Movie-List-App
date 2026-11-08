import './CustomInput.css';
import { useRef, useEffect } from 'react';

export default function CustomInput({ 
  placeholder, 
  value, 
  onChange, 
  type = 'text',
  name,
  id,
  required = false,
  as = 'input'
}) {
  const textareaRef = useRef(null);

  useEffect(() => {
    if (as === 'textarea' && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
    // Prevent scroll-into-view on focus
    if (as === 'textarea' && textareaRef.current) {
      const el = textareaRef.current;
      const preventScroll = (e) => {
        e.preventDefault();
      };
      el.addEventListener('focus', preventScroll, { passive: false });
      return () => el.removeEventListener('focus', preventScroll);
    }
  }, [value, as]);

  if (as === 'textarea') {
    return (
      <textarea
        ref={textareaRef}
        className="custom-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        id={id}
        required={required}
      />
    );
  }

  return (
    <input
      type={type}
      className="custom-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      id={id}
      required={required}
    />
  );
}
