import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './index.css';

const rootEl = document.getElementById('root')!;
const appTree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const normalizePath = (p: string) => {
  const stripped = p.replace(/\/+$/, '');
  return stripped === '' ? '/' : stripped;
};

const prerenderedPath = rootEl.dataset.prerenderPath;
const currentPath = normalizePath(window.location.pathname);
const canHydrate =
  Boolean(prerenderedPath) &&
  normalizePath(prerenderedPath!) === currentPath &&
  rootEl.innerHTML.trim().length > 0 &&
  !rootEl.innerHTML.includes('<!--app-html-->');

if (canHydrate) {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}
