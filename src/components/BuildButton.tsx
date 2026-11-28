import { ArrowUpRight, Terminal } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export function BuildButton({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function goToContact() {
    onClick?.();
    if (pathname === '/') document.getElementById('contact')?.scrollIntoView();
    else navigate('/#contact');
  }

  return (
    <button type="button" onClick={goToContact} className={`build-button ${className}`}>
      <Terminal className="w-3.5 h-3.5" />
      <span>Let's Build</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>
  );
}
