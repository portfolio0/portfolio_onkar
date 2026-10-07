import { gsap } from 'gsap';

export function animateHeroEntrance(
  container: HTMLElement | null,
  options?: { prefersReducedMotion?: boolean }
) {
  if (!container || options?.prefersReducedMotion) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    // Tagline / small label reveal
    tl.fromTo(
      '.hero-label',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.15 }
    );

    // Oversized kinetic headline words
    tl.fromTo(
      '.hero-headline-word',
      { y: 70, opacity: 0, rotateZ: 2 },
      {
        y: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 1.0,
        stagger: 0.05,
        ease: 'power4.out',
      },
      '-=0.5'
    );

    // Offset subtext and metadata column
    tl.fromTo(
      '.hero-subtext',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      '-=0.6'
    );

    // Action button & quick badges
    tl.fromTo(
      '.hero-actions',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.6'
    );

    // Scroll cue
    tl.fromTo(
      '.hero-scroll-cue',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.4'
    );

    // Continuous subtle pulse on the scroll line
    gsap.to('.hero-scroll-indicator', {
      y: 12,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, container);

  return () => ctx.revert();
}
