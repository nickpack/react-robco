import { useCallback, useEffect, useRef, useState } from 'react';

import type {
    TypewriterOptions,
    TypewriterState,
} from '../types/typography/Typewriter';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Reveals `text` one character at a time, like a terminal printing output.
 * Respects `prefers-reduced-motion` by revealing the text instantly. Changing
 * `text` restarts the animation.
 */
export const useTypewriter = (
    text: string,
    {
        speed = 35,
        startDelay = 0,
        enabled = true,
        onComplete,
    }: TypewriterOptions = {},
): TypewriterState => {
    const reducedMotion = usePrefersReducedMotion();
    const animate = enabled && !reducedMotion && speed > 0;

    const [progress, setProgress] = useState({ text, count: 0 });
    if (progress.text !== text) {
        setProgress({ text, count: 0 });
    }

    const count = animate
        ? Math.min(progress.text === text ? progress.count : 0, text.length)
        : text.length;
    const done = count >= text.length;

    const onCompleteRef = useRef(onComplete);
    useEffect(() => {
        onCompleteRef.current = onComplete;
    });

    useEffect(() => {
        if (done) {
            return;
        }
        const delay = count === 0 ? startDelay + speed : speed;
        const scheduled = Date.now();
        const timer = setTimeout(() => {
            // Browsers clamp short timers, so reveal as many characters as
            // the elapsed time allows rather than strictly one per tick.
            const late = Math.max(0, Date.now() - scheduled - delay);
            const steps = 1 + Math.floor(late / speed);
            setProgress((previous) => ({
                ...previous,
                count: previous.count + steps,
            }));
        }, delay);
        return () => {
            clearTimeout(timer);
        };
    }, [count, done, speed, startDelay]);

    useEffect(() => {
        if (done) {
            onCompleteRef.current?.();
        }
    }, [done, text]);

    const skip = useCallback(() => {
        setProgress({ text, count: text.length });
    }, [text]);

    return { output: text.slice(0, count), done, skip };
};
