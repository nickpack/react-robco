import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';

import '../src/styles/index.scss';
import { App } from './App';
import './playground.scss';

const root = document.getElementById('root');

if (root) {
    createRoot(root).render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
}
