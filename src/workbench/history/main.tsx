import { hydrateRoot,createRoot } from 'react-dom/client';
import HistoryWorkbench from './Workbench';
const root=document.getElementById('workbench-root')!;
const app=<HistoryWorkbench/>;
if(root.children.length)hydrateRoot(root,app);else createRoot(root).render(app);
