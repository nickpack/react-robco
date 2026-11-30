import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ObjectiveList } from '../ObjectiveList';

describe('ObjectiveList', () => {
    it('marks completed and optional objectives', () => {
        render(
            <ObjectiveList
                aria-label="Objectives"
                items={[
                    { label: 'Find the vault', done: true },
                    { id: 'talk', label: <em>Talk to the Overseer</em> },
                    { label: <em>Explore the wasteland</em>, optional: true },
                ]}
            />,
        );
        const items = screen.getAllByRole('listitem');
        expect(items[0]).toHaveClass('done');
        expect(items[0]).toHaveTextContent('■Find the vault (completed)');
        expect(items[1]).not.toHaveClass('done');
        expect(items[1]).toHaveTextContent('□Talk to the Overseer');
        expect(items[2]).toHaveTextContent('□Explore the wasteland (Optional)');
    });
});
