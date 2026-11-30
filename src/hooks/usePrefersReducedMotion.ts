import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

// React only calls these in the browser (the server uses the server
// snapshot), but very old browsers may lack matchMedia.
const subscribe = (onChange: () => void) => {
    if (!('matchMedia' in window)) {
        return () => undefined;
    }
    const media = window.matchMedia(QUERY);
    media.addEventListener('change', onChange);
    return () => {
        media.removeEventListener('change', onChange);
    };
};

const getSnapshot = () =>
    'matchMedia' in window && window.matchMedia(QUERY).matches;

const getServerSnapshot = () => false;

/**
 * Tracks the user's `prefers-reduced-motion` setting. Animated components use
 * this to render their final state immediately instead of animating.
 */
export const usePrefersReducedMotion = () =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
