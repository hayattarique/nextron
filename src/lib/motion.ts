/** The parts of Motion (formerly Framer Motion) this site uses. Always import this file lazily, to keep the first load small. */
export { animate } from 'motion/mini';
export { inView, spring } from 'motion';

export const easeOut = [0.22, 1, 0.36, 1] as const;
