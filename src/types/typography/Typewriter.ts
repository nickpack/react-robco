export interface TypewriterOptions {
    /** Milliseconds between each character. Defaults to 35. */
    speed?: number;
    /** Milliseconds to wait before typing the first character. */
    startDelay?: number;
    /** When false the full text is returned immediately. Defaults to true. */
    enabled?: boolean;
    /** Called once the full text has been revealed (or skipped to). */
    onComplete?: () => void;
}

export interface TypewriterState {
    /** The portion of the text revealed so far. */
    output: string;
    /** True once the full text has been revealed. */
    done: boolean;
    /** Immediately reveals the remainder of the text. */
    skip: () => void;
}
