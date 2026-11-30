import { useCallback } from 'react';
import WorkbenchApp from '../WorkbenchApp';
import type { SceneRendererProps } from '../types';
import { historyJourney } from './data';
import { HistoryScene } from './Illustrations';
export default function HistoryWorkbench(){const renderScene=useCallback(({stepIndex}:SceneRendererProps)=><HistoryScene stepIndex={stepIndex}/>,[]);return <WorkbenchApp config={historyJourney} renderScene={renderScene}/>}
