import { hydrateRoot,createRoot } from 'react-dom/client';
import VibeWorkbench from './Workbench';
const root=document.getElementById('workbench-root')!;
const app=<VibeWorkbench/>;
if(root.children.length)hydrateRoot(root,app);else createRoot(root).render(app);
