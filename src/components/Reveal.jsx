import { useReveal } from '../hooks/useReveal.js';

// Wrapper that mirrors the original `.reveal` / `.reveal.active` behavior.
export default function Reveal({ className = '', children, ...rest }) {
  const { ref, active } = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal${active ? ' active' : ''}${className ? ` ${className}` : ''}`}
      {...rest}
    >
      {children}
    </div>
  );
}
