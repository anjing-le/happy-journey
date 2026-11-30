import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WorkbenchApp from './WorkbenchApp';

const container = document.getElementById('workbench-root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <WorkbenchApp />
    </StrictMode>,
  );
}
