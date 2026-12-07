import React, { useId } from 'react';

import { cx } from '../../../utils/cx';
import styles from './PhosphorImage.module.scss';

export interface PhosphorImageProps extends React.ComponentPropsWithRef<'img'> {
    /**
     * How the image is mapped onto the phosphor:
     * - `photo` (default): light areas glow, dark areas become the glass.
     * - `lineart`: dark lines on a light background become glowing lines,
     *   like the Pip-Boy's item and perk illustrations.
     * - `silhouette`: the shape of a transparent PNG/SVG is filled solid.
     */
    mode?: 'photo' | 'lineart' | 'silhouette';
    /** Draw a bordered frame around the image. Defaults to false. */
    framed?: boolean;
    /** Class name for the wrapping frame element. */
    frameClassName?: string;
}

// Keeps only the source's own alpha (RGB is replaced by the flood colour).
const SOURCE_ALPHA = '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0';

// Each mode derives an opacity mask from the source image; the result is the
// phosphor colour shown through that mask, so the glass shows wherever the
// image is "dark" without relying on blend modes.
const ALPHA_TRANSFORM: Record<
    NonNullable<PhosphorImageProps['mode']>,
    React.ReactNode
> = {
    photo: (
        <>
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
                <feFuncA type="linear" slope="1.2" />
            </feComponentTransfer>
        </>
    ),
    lineart: (
        <>
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
                <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
        </>
    ),
    silhouette: <feColorMatrix type="matrix" values={SOURCE_ALPHA} />,
};

/**
 * An image drawn by the screen itself, in the active phosphor colour.
 */
export const PhosphorImage: React.FC<PhosphorImageProps> = ({
    mode = 'photo',
    framed = false,
    frameClassName,
    className,
    style,
    ...rest
}) => {
    const filterId = `robco-phosphor-${useId().replace(/[^\w-]/g, '')}`;

    return (
        <span
            className={cx(styles.root, framed && styles.framed, frameClassName)}
        >
            <svg aria-hidden className={styles.defs}>
                <filter
                    id={filterId}
                    colorInterpolationFilters="sRGB"
                    x="0"
                    y="0"
                    width="1"
                    height="1"
                >
                    {ALPHA_TRANSFORM[mode]}
                    <feComposite
                        in2="SourceAlpha"
                        operator="in"
                        result="mask"
                    />
                    <feFlood className={styles.flood} />
                    <feComposite in2="mask" operator="in" />
                </filter>
            </svg>
            <img
                {...rest}
                className={cx(styles.image, styles[mode], className)}
                style={{ ...style, filter: `url("#${filterId}")` }}
            />
        </span>
    );
};
