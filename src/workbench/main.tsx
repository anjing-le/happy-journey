import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ComputerWorkbench from './computerWorkbench';

const container = document.getElementById('workbench-root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <ComputerWorkbench />
    </StrictMode>,
  );
}
