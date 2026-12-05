import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { markQuotaCooldown } from './utils/placesCache';

// Register global Google Maps Platform auth/quota listener before React render
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  markQuotaCooldown();
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('ApiProjectMapError') ||
    msg.includes('RefererNotAllowedMapError') ||
    msg.includes('InvalidKeyMapError')
  ) {
    markQuotaCooldown();
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);
