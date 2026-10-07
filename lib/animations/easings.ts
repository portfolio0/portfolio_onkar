// Custom cinematic & editorial easing curves
export const EASINGS = {
  // Primary site-wide easing: exponential deceleration (expo-out)
  expoOut: [0.16, 1, 0.3, 1] as const,
  
  // Dramatic entrance / curtain reveals
  cinematic: [0.22, 1, 0.36, 1] as const,
  
  // Subtle tactile spring
  smoothSnap: [0.34, 1.56, 0.64, 1] as const,
  
  // Gentle fluid deceleration
  gentle: [0.25, 0.1, 0.25, 1] as const,
  
  // Power3 out equivalent for GSAP string format
  gsapExpo: 'power3.out',
  gsapCinematic: 'power4.out',
  gsapCustom: 'expo.out',
};

export const DURATIONS = {
  micro: 0.3,
  standard: 0.5,
  reveal: 0.8,
  hero: 1.2,
  pinnedChapter: 0.6,
};
