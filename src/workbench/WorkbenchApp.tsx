import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { computerJourney } from './computerData';
import { StageCanvas } from './StageCanvas';
import type { Lesson, SceneRendererProps, TrackJourneyConfig } from './types';
import './workbench.css';

const STEP_SCROLL_PX = 108;
/** Hold steady during active scrolling; settle unfinished sub-page charge smoothly after 320ms idle */
const IDLE_DECAY_DELAY_MS = 320;
const HORIZONTAL_STEP_PX = 76;

type FlatLessonItem = {
  chapterId: string;
  chapterTitle: string;
  part?: string;
  sourceUrl?: string;
  lesson: Lesson;
};

export default function WorkbenchApp({
  config = computerJourney,
  renderScene,
}: {
  config?: TrackJourneyConfig;
  renderScene?: (props: SceneRendererProps) => ReactNode;
}) {
  const base = import.meta.env.BASE_URL || '/';
  const storageKey = `happy-journey:${config.id}:v6`;

  const flatLessons = useMemo<FlatLessonItem[]>(
    () =>
      config.chapters.flatMap((ch) =>
        ch.lessons.map((lesson) => ({
          chapterId: ch.id,
          chapterTitle: ch.title,
          part: ch.part,
          sourceUrl: lesson.sourceUrl ?? ch.sourceUrl,
          lesson,
        })),
      ),
    [config],
  );

  const [lessonId, setLessonId] = useState<string>(flatLessons[0].lesson.id);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [paused, setPaused] = useState<boolean>(false);
  const [replaySeed, setReplaySeed] = useState<number>(0);
  const [scaleOverride, setScaleOverride] = useState<number | null>(null);
  const [treeScrolled, setTreeScrolled] = useState<boolean>(false);
  const [chapterExpansion, setChapterExpansion] = useState<{
    lessonId: string;
    chapterId: string | null;
  } | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const treeRef = useRef<HTMLElement | null>(null);
  // Direct DOM map of lessonId -> .wb-tab__fill span for 120fps zero-React-render GPU updates
  const fillRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const tabBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const chapterRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const currentIdx = Math.max(
    0,
    flatLessons.findIndex((item) => item.lesson.id === lessonId),
  );
  const currentItem = flatLessons[currentIdx];
  const currentLesson = currentItem.lesson;
  const totalSteps = Math.max(1, currentLesson.steps.length);
  const safeStepIndex = Math.min(stepIndex, totalSteps - 1);
  const currentStep = currentLesson.steps[safeStepIndex];

  // Wrap-around lesson neighbors so scrolling never slams into a dead wall
  const nextWrapLesson = flatLessons[(currentIdx + 1) % flatLessons.length].lesson;
  const prevWrapLesson =
    flatLessons[(currentIdx - 1 + flatLessons.length) % flatLessons.length].lesson;
  const linearNextLesson = flatLessons[currentIdx + 1]?.lesson ?? null;

  // Imperative 120fps physics state (zero React state updates per wheel/rAF frame!)
  // `charge` (-100..+100) tracks sub-page movement within the current 1/N page slice.
  const motionRef = useRef<{
    charge: number;
    rafId: number | null;
    lastFrameTs: number;
    lastInputTs: number;
    lastWheelTs: number;
    prevAbsWheelDelta: number;
    lockedAxis: 'x' | 'y' | null;
    axisSampleX: number;
    axisSampleY: number;
    consumedFlickDir: number; // -1, 0, +1: 1-flick-1-page detent absorbing passive inertia tail
    switchTs: number;
    smoothNextCommit: boolean;
  }>({
    charge: 0,
    rafId: null,
    lastFrameTs: 0,
    lastInputTs: 0,
    lastWheelTs: 0,
    prevAbsWheelDelta: 0,
    lockedAxis: null,
    axisSampleX: 0,
    axisSampleY: 0,
    consumedFlickDir: 0,
    switchTs: 0,
    smoothNextCommit: false,
  });

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lockedAxis: 'x' | 'y' | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lockedAxis: null,
  });

  // Paint page-proportional progress (`(stepIdx + subCharge/100) / totalSteps`) directly onto GPU layer
  const paintProgressDOM = (
    activeId: string,
    stepIdx: number,
    stepsCount: number,
    signedSubCharge: number,
    animate = false,
  ) => {
    const n = Math.max(1, stepsCount);
    let ratio = 0;
    let origin = 'left center';

    if (signedSubCharge < 0 && stepIdx === 0) {
      origin = 'right center';
      ratio = Math.min(1, Math.abs(signedSubCharge) / 100 / Math.max(2, n));
    } else {
      origin = 'left center';
      ratio = Math.min(1, Math.max(0, (stepIdx + signedSubCharge / 100) / n));
    }

    for (const [id, span] of Object.entries(fillRefs.current)) {
      if (!span) continue;
      span.style.transition = animate
        ? 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease'
        : 'none';
      if (id === activeId && ratio > 0.002) {
        span.style.transformOrigin = origin;
        span.style.opacity = '1';
        span.style.transform = `scaleX(${ratio.toFixed(4)})`;
      } else {
        span.style.opacity = '0';
        span.style.transform = 'scaleX(0)';
      }
    }
  };

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { lessonId?: string; stepIndex?: number };
      if (parsed.lessonId && flatLessons.some((f) => f.lesson.id === parsed.lessonId)) {
        setLessonId(parsed.lessonId);
        setStepIndex(parsed.stepIndex ?? 0);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [flatLessons, storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ lessonId, stepIndex: safeStepIndex }),
      );
    } catch {
      // Ignore quota errors
    }
    const animate = motionRef.current.smoothNextCommit;
    motionRef.current.smoothNextCommit = false;
    paintProgressDOM(lessonId, safeStepIndex, totalSteps, motionRef.current.charge, animate);

    const treeEl = treeRef.current;
    const btnEl = tabBtnRefs.current[lessonId];
    const chapEl = chapterRefs.current[currentItem.chapterId];
    if (treeEl && btnEl) {
      const treeRect = treeEl.getBoundingClientRect();
      const btnRect = btnEl.getBoundingClientRect();
      const chapRect = chapEl?.getBoundingClientRect();
      const topTarget = chapRect ? Math.min(chapRect.top, btnRect.top) : btnRect.top;
      const pad = 42;
      let nextTop = treeEl.scrollTop;
      if (btnRect.bottom > treeRect.bottom - pad) {
        nextTop = treeEl.scrollTop + (btnRect.bottom - (treeRect.bottom - pad));
        treeEl.scrollTo({ top: nextTop, behavior: 'smooth' });
      } else if (topTarget < treeRect.top + pad) {
        nextTop = Math.max(0, treeEl.scrollTop - (treeRect.top + pad - topTarget));
        treeEl.scrollTo({ top: nextTop, behavior: 'smooth' });
      }
      setTreeScrolled(nextTop > 6);
    }
  }, [currentItem.chapterId, lessonId, safeStepIndex, storageKey, totalSteps]);

  const selectLesson = (targetId: string, targetStep = 0) => {
    setChapterExpansion(null);
    motionRef.current.charge = 0;
    motionRef.current.smoothNextCommit = true;
    setLessonId(targetId);
    setStepIndex(targetStep);
    setScaleOverride(null);
    setPaused(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const goPrevStep = (fromScroll = false) => {
    motionRef.current.charge = 0;
    motionRef.current.smoothNextCommit = !fromScroll;
    setScaleOverride(null);
    if (safeStepIndex > 0) {
      if (fromScroll) {
        paintProgressDOM(lessonId, safeStepIndex - 1, totalSteps, 0, false);
      }
      setStepIndex(safeStepIndex - 1);
    } else {
      const prevSteps = Math.max(1, prevWrapLesson.steps.length);
      if (fromScroll) {
        paintProgressDOM(prevWrapLesson.id, prevSteps - 1, prevSteps, 0, false);
      }
      setChapterExpansion(null);
      setLessonId(prevWrapLesson.id);
      setStepIndex(prevSteps - 1);
    }
  };

  const goNextStep = (fromScroll = false) => {
    motionRef.current.charge = 0;
    motionRef.current.smoothNextCommit = !fromScroll;
    setScaleOverride(null);
    if (safeStepIndex < totalSteps - 1) {
      if (fromScroll) {
        paintProgressDOM(lessonId, safeStepIndex + 1, totalSteps, 0, false);
      }
      setStepIndex(safeStepIndex + 1);
    } else {
      if (fromScroll) {
        paintProgressDOM(nextWrapLesson.id, 0, Math.max(1, nextWrapLesson.steps.length), 0, false);
      }
      setChapterExpansion(null);
      setLessonId(nextWrapLesson.id);
      setStepIndex(0);
    }
  };

  const liveRef = useRef({
    lessonId,
    safeStepIndex,
    totalSteps,
    goPrevStep,
    goNextStep,
    searchOpen,
  });
  liveRef.current = {
    lessonId,
    safeStepIndex,
    totalSteps,
    goPrevStep,
    goNextStep,
    searchOpen,
  };

  const startDecayLoop = () => {
    const m = motionRef.current;
    if (m.rafId !== null) return;
    m.lastFrameTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - m.lastFrameTs) / 1000));
      m.lastFrameTs = now;

      const absC = Math.abs(m.charge);
      if (absC < 0.35) {
        m.charge = 0;
        m.rafId = null;
        const lv = liveRef.current;
        paintProgressDOM(lv.lessonId, lv.safeStepIndex, lv.totalSteps, 0, false);
        return;
      }

      if (!dragRef.current.active && now - m.lastInputTs >= IDLE_DECAY_DELAY_MS) {
        const nextAbs = Math.max(0, absC * Math.pow(0.012, dt) - 32 * dt);
        m.charge = Math.sign(m.charge) * nextAbs;
        const lv = liveRef.current;
        paintProgressDOM(lv.lessonId, lv.safeStepIndex, lv.totalSteps, m.charge, false);
      }

      m.rafId = window.requestAnimationFrame(tick);
    };

    m.rafId = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (motionRef.current.rafId !== null) {
        window.cancelAnimationFrame(motionRef.current.rafId);
      }
    };
  }, []);

  // High-precision 120Hz Wheel & Trackpad Engine
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (liveRef.current.searchOpen) return;

      const targetEl = e.target as HTMLElement | null;
      // Left index area (.wb-rail): scroll the TOC naturally instead of charging the lesson bar
      if (targetEl?.closest('.wb-tree')) {
        return;
      }
      if (targetEl?.closest('.wb-rail')) {
        e.preventDefault();
        treeRef.current?.scrollBy({ top: e.deltaY });
        return;
      }

      // Only allow native scroll inside right explanation body if its text genuinely overflows
      const rightBody = targetEl?.closest('.wb-panel__body') as HTMLElement | null;
      if (rightBody && rightBody.scrollHeight > rightBody.clientHeight + 2 && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const atTop = rightBody.scrollTop <= 0 && e.deltaY < 0;
        const atBottom =
          rightBody.scrollTop + rightBody.clientHeight >= rightBody.scrollHeight - 1 && e.deltaY > 0;
        if (!atTop && !atBottom) {
          return;
        }
      }

      e.preventDefault();

      const now = performance.now();
      const m = motionRef.current;
      const unitScale = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 120 : 1;
      const dx = e.deltaX * unitScale;
      const dy = e.deltaY * unitScale;
      const gapMs = now - m.lastWheelTs;
      m.lastWheelTs = now;

      // New distinct gesture after > 95ms pause -> unlock axis & clear inertia locks
      if (gapMs > 95) {
        m.lockedAxis = null;
        m.axisSampleX = 0;
        m.axisSampleY = 0;
        m.consumedFlickDir = 0;
      }

      // Determine gesture axis lock cleanly so diagonal trackpad jitter never interrupts
      if (!m.lockedAxis) {
        m.axisSampleX += Math.abs(dx);
        m.axisSampleY += Math.abs(dy);
        if (m.axisSampleX + m.axisSampleY >= 3.5) {
          m.lockedAxis = m.axisSampleX > m.axisSampleY * 1.12 ? 'x' : 'y';
        }
      }

      const activeAxis = m.lockedAxis ?? (Math.abs(dx) > Math.abs(dy) * 1.12 ? 'x' : 'y');
      const rawDelta = activeAxis === 'x' ? dx : dy;
      const stepDist = activeAxis === 'x' ? HORIZONTAL_STEP_PX : STEP_SCROLL_PX;
      const absDelta = Math.abs(rawDelta);
      if (absDelta < 0.05) return;
      const dir = Math.sign(rawDelta);

      // Strict 1-flick-1-page detent: absorb passive coasting inertia after advancing a page,
      // BUT unlock immediately on direction reversal OR a fresh accelerating finger stroke!
      if (m.consumedFlickDir !== 0) {
        const reversed = dir !== m.consumedFlickDir;
        const reAccelerated = now - m.switchTs > 130 && absDelta > m.prevAbsWheelDelta * 1.45 + 3.5;
        if (reversed || reAccelerated) {
          m.consumedFlickDir = 0;
        } else {
          m.prevAbsWheelDelta = absDelta;
          return;
        }
      }
      m.prevAbsWheelDelta = absDelta;

      // Smooth 1:1 tracking for trackpad glides & mouse wheels within the current 1/N page slice
      const cappedDelta = dir * Math.min(42, absDelta);
      const deltaPct = (cappedDelta / stepDist) * 100;

      // Reversing direction sheds opposite sub-page charge briskly
      if (m.charge !== 0 && Math.sign(deltaPct) !== Math.sign(m.charge)) {
        m.charge += deltaPct * 1.35;
      } else {
        m.charge += deltaPct;
      }

      // Only active non-tail movement refreshes the hold timer (tiny <1.2px coasting tail won't block decay)
      if (absDelta >= 1.2) {
        m.lastInputTs = now;
      }

      const lv = liveRef.current;

      if (m.charge >= 100) {
        m.charge = 0;
        m.consumedFlickDir = 1;
        m.switchTs = now;
        lv.goNextStep(true);
        return;
      }

      if (m.charge <= -100) {
        m.charge = 0;
        m.consumedFlickDir = -1;
        m.switchTs = now;
        lv.goPrevStep(true);
        return;
      }

      paintProgressDOM(lv.lessonId, lv.safeStepIndex, lv.totalSteps, m.charge, false);
      startDecayLoop();
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        return;
      }
      if (liveRef.current.searchOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        liveRef.current.goNextStep(false);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        liveRef.current.goPrevStep(false);
      } else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        setPaused(false);
        setReplaySeed((s) => s + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const unlockedNumberedCount = useMemo(
    () => config.chapters.filter((c) => Boolean(c.title) && c.lessons.length > 0).length,
    [config.chapters],
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const hits: { lesson: Lesson; stepIdx: number; label: string; sub: string }[] = [];
    if (!q) {
      const unlockedChapters = config.chapters.filter((c) => c.lessons.length > 0);
      if (unlockedChapters.length > 2) {
        return unlockedChapters.map((ch) => {
          const first = ch.lessons[0];
          return {
            lesson: first,
            stepIdx: 0,
            label: ch.title || first.title,
            sub: `${ch.part ? `${ch.part} · ` : ''}${first.steps[0].lead || first.steps[0].title}`,
          };
        });
      }
      return flatLessons.map((item) => ({
        lesson: item.lesson,
        stepIdx: 0,
        label: item.lesson.title,
        sub: item.lesson.steps[0].title,
      }));
    }
    for (const item of flatLessons) {
      item.lesson.steps.forEach((st, idx) => {
        const pointsText = st.points?.map((p) => `${p.label} ${p.text}`).join(' ') ?? '';
        const searchable = `${item.part ?? ''} ${item.chapterTitle} ${item.lesson.title} ${st.title} ${st.lead ?? ''} ${pointsText} ${st.takeaway ?? ''} ${st.body ?? ''}`.toLowerCase();
        if (searchable.includes(q)) {
          hits.push({
            lesson: item.lesson,
            stepIdx: idx,
            label: `${item.chapterTitle ? `${item.chapterTitle.split('·')[0].trim()} · ` : ''}${item.lesson.title} · ${st.title}`,
            sub: st.lead || st.body || '',
          });
        }
      });
    }
    return hits.slice(0, 24);
  }, [config.chapters, flatLessons, searchQuery]);

  const rootStyle = {
    '--accent': config.theme.accent,
    '--accent-soft': config.theme.accentSoft,
    '--accent-mid': config.theme.accentMid,
    '--accent-ink': config.theme.accentInk,
    '--tab-fill': config.theme.tabFill,
    '--tab-rest': config.theme.tabRest,
    '--cursor-default': `url('${base}cursors/cursor.png'), auto`,
    '--cursor-pointer': `url('${base}cursors/pointer.png') 10 4, pointer`,
  } as CSSProperties;

  const isFirstOverall = currentIdx === 0 && safeStepIndex === 0;
  const isLastStepInLesson = safeStepIndex === currentLesson.steps.length - 1;
  const cleanNextLessonTitle = linearNextLesson?.title.replace(/^\d+(?:\.\d+)?\s*/, '') ?? '';
  const nextButtonText = !isLastStepInLesson
    ? currentStep.anchor
    : linearNextLesson
      ? cleanNextLessonTitle
      : '回到开头';

  const activeScaleN = scaleOverride ?? (safeStepIndex === 0 ? 2 : safeStepIndex === 1 ? 4 : 8);

  return (
    <div
      ref={shellRef}
      className={`wb-shell ${sidebarCollapsed ? 'wb-shell--collapsed' : ''}`}
      style={rootStyle}
      onPointerDown={(e) => {
        if (searchOpen) return;
        const target = e.target as HTMLElement;
        if (target.closest('a, button, input, pre, .wb-rail')) return;
        dragRef.current = {
          active: true,
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          lockedAxis: null,
        };
      }}
      onPointerMove={(e) => {
        const d = dragRef.current;
        if (!d.active || d.pointerId !== e.pointerId) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;

        if (!d.lockedAxis && Math.hypot(dx, dy) >= 8) {
          d.lockedAxis = Math.abs(dx) > Math.abs(dy) * 1.1 ? 'x' : 'y';
        }
        if (!d.lockedAxis) return;

        // Dragging left (dx < 0) or up (dy < 0) advances 1 page; right (dx > 0) or down (dy > 0) rewinds 1 page
        const rawDrag = d.lockedAxis === 'x' ? dx : dy;
        const dragDist = d.lockedAxis === 'x' ? 68 : 88;
        const pct = Math.min(100, (Math.abs(rawDrag) / dragDist) * 100);
        const signed = (rawDrag < 0 ? 1 : -1) * pct;
        motionRef.current.charge = signed;
        motionRef.current.lastInputTs = performance.now();
        paintProgressDOM(lessonId, safeStepIndex, totalSteps, signed, false);

        if (pct >= 100) {
          d.active = false;
          motionRef.current.charge = 0;
          if (rawDrag < 0) goNextStep(true);
          else goPrevStep(true);
        }
      }}
      onPointerUp={() => {
        const d = dragRef.current;
        if (!d.active) return;
        d.active = false;
        motionRef.current.lastInputTs = performance.now() - (IDLE_DECAY_DELAY_MS - 120);
        startDecayLoop();
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        motionRef.current.lastInputTs = 0;
        startDecayLoop();
      }}
    >
      {mobileMenuOpen && (
        <div className="wb-backdrop" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
      )}

      {/* Left Curriculum Rail — GPU-Composited Charge Layer Inside Active Tab */}
      <aside className={`wb-rail ${mobileMenuOpen ? 'wb-rail--open' : ''}`} aria-label="课程目录">
        <div className="wb-rail__top">
          <a className="wb-back" href={base} aria-label="返回首页" title="返回首页">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 3.5L5.5 8 10 12.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{config.name}</span>
          </a>

          <div className="wb-rail__actions">
            <button
              type="button"
              className="wb-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="搜索 (⌘K)"
              title="⌘K"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="7" cy="7" r="4.6" />
                <path d="M10.5 10.5L13.8 13.8" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="wb-icon-btn wb-desktop-only"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="收起目录"
              title="收起目录"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="2.5" width="12" height="11" rx="2.5" />
                <line x1="6" y1="2.5" x2="6" y2="13.5" />
              </svg>
            </button>
            <button
              type="button"
              className="wb-icon-btn wb-mobile-only"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="关闭目录"
              title="关闭目录"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <nav
          ref={treeRef}
          className={`wb-tree ${treeScrolled ? 'wb-tree--scrolled' : ''}`}
          onScroll={(e) => setTreeScrolled(e.currentTarget.scrollTop > 6)}
        >
          {config.chapters.map((chapter, chapterIndex) => {
            const isRootOverview = !chapter.title;
            const hasLessons = chapter.lessons.length > 0;
            const isExpanded =
              isRootOverview ||
              (chapterExpansion?.lessonId === lessonId
                ? chapterExpansion.chapterId === chapter.id
                : chapter.id === currentItem.chapterId ||
                  (!currentItem.chapterTitle && unlockedNumberedCount === 1 && hasLessons));

            return (
              <div
                key={chapter.id}
                ref={(node) => {
                  chapterRefs.current[chapter.id] = node;
                }}
                className={`wb-chapter ${hasLessons ? '' : 'wb-chapter--index'}`}
              >
                {chapter.part && chapter.part !== config.chapters[chapterIndex - 1]?.part && (
                  <div className="wb-book-part">{chapter.part}</div>
                )}
                {chapter.title &&
                  (hasLessons ? (
                    <button
                      type="button"
                      className="wb-chapter__head wb-chapter__head--btn"
                      aria-expanded={isExpanded}
                      data-current={chapter.id === currentItem.chapterId || undefined}
                      aria-controls={`wb-${config.id}-${chapter.id}-lessons`}
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                        setChapterExpansion({
                          lessonId,
                          chapterId: isExpanded ? null : chapter.id,
                        });
                      }}
                    >
                      <span className="wb-chapter__swatch" style={{ background: chapter.swatch }} aria-hidden="true" />
                      <span className="wb-chapter__title">{chapter.title}</span>
                      <span className="wb-chapter__chevron" aria-hidden="true">›</span>
                    </button>
                  ) : (
                    <div className="wb-chapter__head">
                      <span className="wb-chapter__swatch" style={{ background: chapter.swatch }} aria-hidden="true" />
                      <span className="wb-chapter__title">{chapter.title}</span>
                    </div>
                  ))}

                {hasLessons && isExpanded && (
                  <div
                    id={`wb-${config.id}-${chapter.id}-lessons`}
                    className={`wb-chapter__list ${isRootOverview ? 'wb-chapter__list--root' : ''}`}
                  >
                    {chapter.lessons.map((lesson) => {
                      const isActive = lesson.id === currentLesson.id;

                      return (
                        <button
                          key={lesson.id}
                          ref={(btn) => {
                            tabBtnRefs.current[lesson.id] = btn;
                          }}
                          type="button"
                          className={[
                            'wb-tab',
                            lesson.isOverview ? 'wb-tab--overview' : '',
                            isActive ? 'wb-tab--active' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={(e) => {
                            if (e.detail > 0) e.currentTarget.blur();
                            selectLesson(lesson.id, 0);
                          }}
                        >
                          <span
                            ref={(node) => {
                              fillRefs.current[lesson.id] = node;
                            }}
                            className="wb-tab__fill"
                            aria-hidden="true"
                          />
                          <span className="wb-tab__title">{lesson.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Center Interactive / Illustrated Diagram Card */}
      <main className="wb-stage-card">
        <div className="wb-stage-card__bar">
          <div className="wb-stage-card__left">
            {sidebarCollapsed && (
              <button
                type="button"
                className="wb-icon-btn wb-desktop-only"
                onClick={() => setSidebarCollapsed(false)}
                aria-label="展开目录"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2" y="2.5" width="12" height="11" rx="2.5" />
                  <line x1="6" y1="2.5" x2="6" y2="13.5" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="wb-icon-btn wb-mobile-only"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="打开目录"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" strokeLinecap="round" />
              </svg>
            </button>
            <h1 className="wb-lesson-heading">{currentLesson.title}</h1>
          </div>

          <div className="wb-stage-card__controls">
            {currentLesson.scene === 'big-o' && (
              <div className="wb-scale-seg" role="group" aria-label="输入规模 n">
                {[2, 4, 8].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`wb-scale-seg__btn ${activeScaleN === val ? 'wb-scale-seg__btn--active' : ''}`}
                    onClick={() => setScaleOverride(val)}
                  >
                    n={val}
                  </button>
                ))}
              </div>
            )}

            {currentStep.animated && (
              <>
                <button
                  type="button"
                  className="wb-icon-btn"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? '继续动画' : '暂停动画'}
                >
                  {paused ? (
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                      <polygon points="4,2.5 13,8 4,13.5" />
                    </svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="3.5" y="3" width="3" height="10" rx="1" />
                      <rect x="9.5" y="3" width="3" height="10" rx="1" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  className="wb-icon-btn"
                  onClick={() => {
                    setPaused(false);
                    setScaleOverride(null);
                    setReplaySeed((s) => s + 1);
                  }}
                  aria-label="重播当前画面"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M13 8a5 5 0 1 1-1.4-3.5M13 2.8v2.6h-2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

        <StageCanvas
          scene={currentLesson.scene}
          stepIndex={safeStepIndex}
          paused={paused}
          replaySeed={replaySeed}
          scaleOverride={scaleOverride}
          onSelectLesson={selectLesson}
          renderScene={renderScene}
        />

        {/* Numberless Segmented Step Capsules (Hidden if single-page diagram) */}
        {currentLesson.steps.length > 1 ? (
          <div className="wb-segments" role="group" aria-label="本节图解页">
            {currentLesson.steps.map((st, idx) => (
              <button
                key={st.title}
                type="button"
                className={`wb-segment ${
                  idx === safeStepIndex
                    ? 'wb-segment--current'
                    : idx < safeStepIndex
                      ? 'wb-segment--done'
                      : ''
                }`}
                aria-label={st.title}
                onClick={(e) => {
                  if (e.detail > 0) e.currentTarget.blur();
                  motionRef.current.charge = 0;
                  motionRef.current.smoothNextCommit = true;
                  setScaleOverride(null);
                  setStepIndex(idx);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="wb-segments-spacer" aria-hidden="true" />
        )}
      </main>

      {/* Right《图解》Key Takeaway Card: Lead Conclusion + Tagged Key Points + Bottom-Line Note */}
      <aside className="wb-panel" aria-label="核心提要">
        <div className="wb-panel__body">
          <h2 className="wb-step-title">{currentStep.title}</h2>

          {currentStep.lead ? (
            <p className="wb-step-lead">{currentStep.lead}</p>
          ) : (
            currentStep.body && <p className="wb-step-copy">{currentStep.body}</p>
          )}

          {currentStep.points && currentStep.points.length > 0 && (
            <ul className="wb-points">
              {currentStep.points.map((pt) => (
                <li key={pt.label} className="wb-point">
                  <span className="wb-point__tag">{pt.label}</span>
                  <span className="wb-point__text">{pt.text}</span>
                </li>
              ))}
            </ul>
          )}

          {currentStep.takeaway && (
            <div className="wb-takeaway">{currentStep.takeaway}</div>
          )}

          {currentStep.code && (
            <pre className="wb-code">
              <code>{currentStep.code}</code>
            </pre>
          )}

          {currentStep.bars && (
            <div className="wb-bars">
              {currentStep.bars.map((bar) => (
                <div key={bar.label} className={`wb-bar-row ${bar.active ? 'wb-bar-row--active' : ''}`}>
                  <div className="wb-bar-row__meta">
                    <span className="wb-bar-row__label">{bar.label}</span>
                    <span className="wb-bar-row__val">{bar.valueText}</span>
                  </div>
                  <div className="wb-bar-row__track">
                    <div className="wb-bar-row__fill" style={{ width: `${bar.ratio}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="wb-stepper">
          <button
            type="button"
            className="wb-btn-prev"
            onClick={() => goPrevStep(false)}
            disabled={isFirstOverall}
            aria-label="上一步"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M10 3.5L5.5 8 10 12.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            className="wb-btn-next"
            onClick={() => goNextStep(false)}
          >
            <span>{nextButtonText}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 3.5L10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </aside>

      {/* Light Translucent Search Input (⌘K, no backdrop-filter) */}
      {searchOpen && (
        <div className="wb-search-layer" onClick={() => setSearchOpen(false)}>
          <div className="wb-search-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="快速跳转">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="输入关键词跳转…"
              className={`wb-search-input ${searchQuery.length > 0 ? 'wb-search-input--filled' : ''}`}
            />
            {searchResults.length > 0 && (
              <div className="wb-search-results">
                {searchResults.map((hit) => (
                  <button
                    key={`${hit.lesson.id}-${hit.stepIdx}`}
                    type="button"
                    className="wb-search-item"
                    onClick={() => selectLesson(hit.lesson.id, hit.stepIdx)}
                  >
                    <span className="wb-search-item__title">{hit.label}</span>
                    <span className="wb-search-item__sub">{hit.sub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
