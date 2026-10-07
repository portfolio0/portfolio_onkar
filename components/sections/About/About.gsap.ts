import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export function setupPinnedAboutSequence(
  container: HTMLElement | null,
  options?: { prefersReducedMotion?: boolean; isMobile?: boolean }
) {
  if (!container || options?.prefersReducedMotion || options?.isMobile) {
    return () => {};
  }

  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {
    const panels = gsap.utils.toArray<HTMLElement>('.about-chapter-panel');
    const totalPanels = panels.length;
    if (totalPanels <= 1) return;

    // Timeline for pinned chapter reveals
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        pin: true,
        start: 'top top',
        end: `+=${totalPanels * 100}%`,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    panels.forEach((panel, i) => {
      if (i === 0) return; // First chapter already visible at start

      // Fade out previous chapter
      tl.to(
        panels[i - 1],
        {
          opacity: 0,
          y: -40,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        i
      );

      // Fade in current chapter
      tl.fromTo(
        panel,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power2.out',
        },
        i + 0.2
      );

      // Update sidebar active index
      tl.to(
        `.about-nav-item-${i}`,
        {
          color: '#E05A38',
          scale: 1.05,
          duration: 0.4,
        },
        i
      );
    });

    // Progress bar scrub
    tl.to(
      '.about-progress-fill',
      {
        scaleY: 1,
        ease: 'none',
        duration: totalPanels,
      },
      0
    );
  }, container);

  return () => ctx.revert();
}
