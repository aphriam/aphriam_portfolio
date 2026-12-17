import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds, options = {}) {
  const [activeId, setActiveId] = useState('');
  const offsetRatio = options.offsetRatio ?? 0.35;

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const triggerY = Math.max(120, window.innerHeight * offsetRatio);
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 80) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds, offsetRatio]);

  return activeId;
}
