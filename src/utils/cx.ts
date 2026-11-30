type ClassValue = string | false | null | undefined;

/**
 * Joins truthy class names into a single className string.
 */
export const cx = (...classes: ClassValue[]) =>
    classes.filter(Boolean).join(' ');
