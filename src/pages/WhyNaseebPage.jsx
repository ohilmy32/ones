import React, { useEffect } from 'react';

const WhyNaseebPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px' }}>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: 700,
                    color: 'var(--color-surface-dark)',
                    marginBottom: '40px',
                    fontFamily: 'var(--font-pencerio)',
                    lineHeight: 1.1
                }}>Why Naseeb?</h1>

                <div style={{
                    fontSize: '1.2rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px'
                }}>
                    <p>
                        Naseeb was built because modern dating apps aren’t designed for you to find your person. They’re designed to keep you swiping. The longer you stay on the app, the more they win, even if nothing goes anywhere.
                    </p>

                    <p>
                        Most matches don’t lead to anything. People swipe out of habit, boredom, or curiosity. Conversations fade. Intentions stay unclear. Time gets wasted.
                    </p>

                    <p style={{
                        fontWeight: 700,
                        color: 'var(--color-surface-dark)',
                        fontSize: '1.4rem',
                        margin: '16px 0'
                    }}>
                        You already know what you’re looking for.
                    </p>

                    <p>
                        Traditional matchmakers can feel formal, expensive, and stuck in the past. Naseeb was built to bring modern technology to something timeless: helping you meet your life partner with intention and respect.
                    </p>

                    <p>
                        No doom swiping. Naseeb makes thoughtful matches and explains exactly why you were introduced, so trust starts from the first moment.
                    </p>

                    <p>
                        Your first meeting can be virtual or in person, whatever feels right.
                    </p>

                    <p style={{
                        fontWeight: 700,
                        color: 'var(--color-accent)',
                        marginTop: '16px'
                    }}>
                        Naseeb doesn’t win by keeping you on the app. Naseeb wins when you do.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyNaseebPage;
