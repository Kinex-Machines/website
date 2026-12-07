import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './intro.css';
import { isLegalPath, legalPages, normalizePath } from './legal';

const root = document.getElementById('root')!;
if (!('CSSViewTransitionRule' in window)) {
  document.documentElement.classList.add('page-transition-fallback');
}
const pathname = normalizePath(window.location.pathname);
if (isLegalPath(pathname)) document.title = `${legalPages[pathname].title} | Kinex Machines`;
if (root.children.length) hydrateRoot(root, <App pathname={pathname} />);
else createRoot(root).render(<App pathname={pathname} />);
