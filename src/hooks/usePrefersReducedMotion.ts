import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

// Creating a MediaQueryList is not free and browsers may hand back a new
// object each time, so keep one per matchMedia implementation. The identity
// check also keeps test doubles (which replace matchMedia) working.
let cachedMatchMedia: typeof window.matchMedia | undefined;
let cachedMedia: MediaQueryList | undefined;

const getMedia = (): MediaQueryList | undefined => {
    // React only calls these in the browser (the server uses the server
    // snapshot), but very old browsers may lack matchMedia.
    if (!('matchMedia' in window)) {
        return undefined;
    }
    // Store the function itself so a replaced implementation (as in tests)
    // invalidates the cache. It is only compared and called here.
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const current = window.matchMedia;
    if (cachedMatchMedia !== current) {
        cachedMatchMedia = current;
        cachedMedia = current.call(window, QUERY);
    }
    return cachedMedia;
};

const subscribe = (onChange: () => void) => {
    const media = getMedia();
    if (!media) {
        return () => undefined;
    }
    media.addEventListener('change', onChange);
    return () => {
        media.removeEventListener('change', onChange);
    };
};

const getSnapshot = () => getMedia()?.matches ?? false;

const getServerSnapshot = () => false;

/**
 * Tracks the user's `prefers-reduced-motion` setting. Animated components use
 * this to render their final state immediately instead of animating.
 */
export const usePrefersReducedMotion = () =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
