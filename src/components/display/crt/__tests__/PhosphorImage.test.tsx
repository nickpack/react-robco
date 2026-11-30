import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { PhosphorImage } from '../PhosphorImage';

const filterFor = (image: HTMLElement) => {
    const id = /url\("#(.+)"\)/.exec(image.style.filter)?.[1];
    return id ? document.getElementById(id) : null;
};

describe('PhosphorImage', () => {
    it('renders a photo, unframed, by default', () => {
        render(<PhosphorImage src="/vault.png" alt="Vault door" />);
        const image = screen.getByRole('img', { name: 'Vault door' });
        expect(image).toHaveClass('image', 'photo');
        expect(image.parentElement).toHaveClass('root');
        expect(image.parentElement).not.toHaveClass('framed');

        const filter = filterFor(image);
        expect(filter?.tagName).toBe('filter');
        expect(filter?.querySelector('feFuncA')).toHaveAttribute(
            'type',
            'linear',
        );
    });

    it('can be framed and styled', () => {
        render(
            <PhosphorImage
                src="/vault.png"
                alt="Vault door"
                framed
                frameClassName="frame"
                className="picture"
                style={{ width: 100 }}
            />,
        );
        const image = screen.getByRole('img');
        expect(image).toHaveClass('picture');
        expect(image.style.width).toBe('100px');
        expect(image.parentElement).toHaveClass('framed', 'frame');
    });

    it('inverts line art', () => {
        render(<PhosphorImage mode="lineart" src="/perk.png" alt="Perk" />);
        const image = screen.getByRole('img');
        expect(image).toHaveClass('lineart');
        expect(filterFor(image)?.querySelector('feFuncA')).toHaveAttribute(
            'tableValues',
            '1 0',
        );
    });

    it('fills a silhouette from the image alpha', () => {
        render(
            <PhosphorImage mode="silhouette" src="/robot.svg" alt="Robot" />,
        );
        const image = screen.getByRole('img');
        expect(image).toHaveClass('silhouette');
        expect(filterFor(image)?.querySelector('feFuncA')).toBeNull();
    });

    it('gives each image its own filter', () => {
        render(
            <>
                <PhosphorImage src="/a.png" alt="A" />
                <PhosphorImage src="/b.png" alt="B" />
            </>,
        );
        const [first, second] = screen.getAllByRole('img');
        expect(first?.style.filter).not.toBe(second?.style.filter);
    });
});
