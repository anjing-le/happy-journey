import { hydrateRoot } from 'react-dom/client';
import MusicWorkbench from './Workbench';
import '../workbench.css';
hydrateRoot(document.getElementById('workbench-root')!, <MusicWorkbench/>);
