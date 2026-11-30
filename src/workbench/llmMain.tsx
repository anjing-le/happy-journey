import { hydrateRoot, createRoot } from 'react-dom/client';
import LlmWorkbench from './llmWorkbench';

const root = document.getElementById('workbench-root')!;
const app = <LlmWorkbench />;
if (root.children.length) hydrateRoot(root, app);
else createRoot(root).render(app);
