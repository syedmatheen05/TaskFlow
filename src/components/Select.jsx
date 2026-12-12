import { ChevronDown } from 'lucide-react';

/** Styled native <select> (keeps full keyboard + mobile behaviour). */
export default function Select({ className = '', children, ...props }) {
  return (
    <div className={`select ${className}`}>
      <select {...props}>{children}</select>
      <ChevronDown size={15} aria-hidden="true" />
    </div>
  );
}
