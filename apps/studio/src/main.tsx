import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { TriangleWorkspace } from './scarf/TriangleWorkspace';
import './styles.css';

const TafiWorkspace = lazy(() => import('./scarf/TafiWorkspace').then(module => module.loadTafiWorkspace()));
const design = new URLSearchParams(window.location.search).get('design');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {design === 'tafi-organic' ? <Suspense fallback={<p>Opening the Tafi stitch chart…</p>}><TafiWorkspace /></Suspense>
      : design === 'atelier-paisley' || design === 'fig-camel' ? <TriangleWorkspace id={design} /> : <App />}
  </StrictMode>,
);
