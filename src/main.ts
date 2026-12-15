import './styles/app.css';
import { bootTimberGridStudio } from './app/legacy-runtime';
import { setupInfoModal } from './ui/info-modal';

function boot(): void {
  bootTimberGridStudio();
  setupInfoModal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
