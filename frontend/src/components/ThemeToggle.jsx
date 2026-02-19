import React from 'react';
import { useTheme } from './ThemeContext';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <div className={`toggle-track ${theme}`}>
                <div className="toggle-thumb">
                    {theme === 'light' ? '☀️' : '🌙'}
                </div>
            </div>

            <style>{`
                .theme-toggle {
                    display: inline-flex;
                    align-items: center;
                    cursor: pointer;
                    user-select: none;
                }

                .toggle-track {
                    width: 56px;
                    height: 28px;
                    background: var(--border-subtle);
                    border-radius: 99px;
                    padding: 3px;
                    position: relative;
                    transition: background 0.3s ease;
                }

                .toggle-track.dark {
                    background: var(--accent-primary);
                }

                .toggle-thumb {
                    width: 22px;
                    height: 22px;
                    background: var(--bg-surface);
                    border-radius: 50%;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    transition: transform 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28);
                }

                .dark .toggle-thumb {
                    transform: translateX(28px);
                    background: var(--bg-body);
                }

                /* Mobile adjustment */
                @media (max-width: 576px) {
                    .toggle-track {
                        width: 48px;
                        height: 24px;
                        padding: 2px;
                    }
                    .toggle-thumb {
                        width: 20px;
                        height: 20px;
                        font-size: 12px;
                    }
                    .dark .toggle-thumb {
                        transform: translateX(24px);
                    }
                }
            `}</style>
        </div>
    );
}
