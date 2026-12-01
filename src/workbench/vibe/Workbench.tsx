import { useCallback, useState, useEffect } from 'react';
import WorkbenchApp from '../WorkbenchApp';
import { ReadingSurface } from '../ReadingSurface';
import type { SceneRendererProps } from '../types';
import { vibeJourney, pages } from './book';
import { Canvas } from './ink';
import { chapterConcepts, prose } from './concepts';
import './vibe.css';
export { pages } from './book';
export function VibeScene({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) { const [zoom, setZoom] = useState(false), [notes, setNotes] = useState(false), [notePage, setNotePage] = useState(0); useEffect(() => { setZoom(false); setNotes(false); setNotePage(0); }, [scene]); const page = pages[scene]?.[stepIndex]; if (!page)
    return null; const chapter = vibeJourney.chapters.findIndex(c => c.lessons.some(l => l.scene === scene)); const terms = chapterConcepts[chapter] ?? []; return <div className="wb-illustration vc-scene" data-vc-scene={scene} data-vc-page={stepIndex}><div className="vc-scene-tools" onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as Element).closest('button'))
    e.stopPropagation(); }}>{terms.length > 0 && <button type="button" onClick={() => setNotes(!notes)} aria-expanded={notes}>{notes ? '回到场景' : '本章概念对照'}</button>}<button className="vc-canvas-zoom" type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? '收起放大' : '放大图解'}</button></div>{notes ? <section onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as Element).closest('button'))
    e.stopPropagation(); }} className="vc-concepts" aria-label="结合本章场景理解相关概念"><h3>把这些词放回本章的场景</h3>{terms.slice(notePage * 2, notePage * 2 + 2).map(t => <article key={t.id}><h4>{t.title} <small>{t.english}</small></h4><p>{prose(t.claim)}。</p><p>{prose(t.example)}。</p></article>)}<div><button disabled={notePage === 0} onClick={() => setNotePage(notePage - 1)}>上一组</button><span>{notePage + 1} / {Math.ceil(terms.length / 2)}</span><button disabled={(notePage + 1) * 2 >= terms.length} onClick={() => setNotePage(notePage + 1)}>下一组</button></div></section> : <ReadingSurface className={`vc-viewport ${zoom ? 'vc-viewport--zoom' : ''}`} panX={zoom} label="图解画布"><Canvas label={page.label}><g key={`${scene}-${stepIndex}`}>{page.render(paused, onSelectLesson)}</g></Canvas></ReadingSurface>}</div>; }
export default function VibeWorkbench() { const renderScene = useCallback((props: SceneRendererProps) => <VibeScene {...props}/>, []); return <WorkbenchApp config={vibeJourney} renderScene={renderScene}/>; }
