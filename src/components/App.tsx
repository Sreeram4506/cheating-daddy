import React from 'react';

const App: React.FC = () => {
    return (
        <div style={{
            padding: '40px',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
            backgroundColor: '#f5f5f7',
            minHeight: '100vh',
            color: '#333'
        }}>
            <header style={{
                textAlign: 'center',
                marginBottom: '40px'
            }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    marginBottom: '10px',
                    color: '#1d1d1f'
                }}>
                    Cheating Daddy Desktop App
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: '#86868b'
                }}>
                    AI Assistant for Interviews and Learning
                </p>
            </header>

            <main style={{
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <section style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '30px',
                    marginBottom: '30px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1.8rem',
                        fontWeight: '600',
                        marginBottom: '20px',
                        color: '#1d1d1f'
                    }}>
                        Key Features Implemented
                    </h2>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0
                    }}>
                        <li style={{
                            padding: '15px 0',
                            borderBottom: '1px solid #e5e5e7',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                backgroundColor: '#007aff',
                                borderRadius: '50%',
                                marginRight: '15px',
                                flexShrink: 0
                            }}></span>
                            <span style={{ fontSize: '1.1rem' }}>
                                Frontend migrated from Lit to React for modern UI development
                            </span>
                        </li>
                        <li style={{
                            padding: '15px 0',
                            borderBottom: '1px solid #e5e5e7',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                backgroundColor: '#007aff',
                                borderRadius: '50%',
                                marginRight: '15px',
                                flexShrink: 0
                            }}></span>
                            <span style={{ fontSize: '1.1rem' }}>
                                Desktop application built with Electron framework
                            </span>
                        </li>
                        <li style={{
                            padding: '15px 0',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                backgroundColor: '#007aff',
                                borderRadius: '50%',
                                marginRight: '15px',
                                flexShrink: 0
                            }}></span>
                            <span style={{ fontSize: '1.1rem' }}>
                                Cross-platform support: Compiles to Windows and macOS executables
                            </span>
                        </li>
                    </ul>
                </section>

                <section style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '30px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '1.8rem',
                        fontWeight: '600',
                        marginBottom: '20px',
                        color: '#1d1d1f'
                    }}>
                        Technology Stack
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '20px'
                    }}>
                        <div style={{
                            padding: '20px',
                            backgroundColor: '#f5f5f7',
                            borderRadius: '8px',
                            textAlign: 'center'
                        }}>
                            <h3 style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                marginBottom: '10px',
                                color: '#1d1d1f'
                            }}>
                                Frontend
                            </h3>
                            <p style={{ color: '#86868b' }}>
                                React 17 + TypeScript
                            </p>
                        </div>
                        <div style={{
                            padding: '20px',
                            backgroundColor: '#f5f5f7',
                            borderRadius: '8px',
                            textAlign: 'center'
                        }}>
                            <h3 style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                marginBottom: '10px',
                                color: '#1d1d1f'
                            }}>
                                Build Tool
                            </h3>
                            <p style={{ color: '#86868b' }}>
                                Webpack + Electron Builder
                            </p>
                        </div>
                        <div style={{
                            padding: '20px',
                            backgroundColor: '#f5f5f7',
                            borderRadius: '8px',
                            textAlign: 'center'
                        }}>
                            <h3 style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                marginBottom: '10px',
                                color: '#1d1d1f'
                            }}>
                                Desktop Framework
                            </h3>
                            <p style={{ color: '#86868b' }}>
                                Electron
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default App;
