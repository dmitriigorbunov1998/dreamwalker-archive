import './App.css'

function App() {
    return (
        <div className="app">
            <main className="library">
                <header className="library-header">
                    <div>
                        <span className="eyebrow">
                          DreamWalker
                        </span>
                        <h1>Library</h1>
                    </div>
                    <button className="profile-button">
                        DW
                    </button>
                </header>

                <section className="library-section">
                    <div className="section-header">
                        <h2>Discography</h2>

                        <span>3 releases</span>
                    </div>

                    <div className="album-list">
                        <article className="album-card">
                            <div className="album-cover album-cover--home">
                                <span>DreamWalker</span>
                            </div>

                            <div className="album-info">
                                <h3>Where the Heart Feels at Home</h3>

                                <p>2026 · Album</p>
                            </div>
                        </article>

                        <article className="album-card">
                            <div className="album-cover album-cover--skin">
                                <span>DreamWalker</span>
                            </div>

                            <div className="album-info">
                                <h3>Beneath the Skin</h3>

                                <p>2026 · Single</p>
                            </div>
                        </article>

                        <article className="album-card">
                            <div className="album-cover album-cover--skin">
                                <span>DreamWalker</span>
                            </div>

                            <div className="album-info">
                                <h3>Dreamer</h3>

                                <p>2026 · Single</p>
                            </div>
                        </article>

                    </div>
                </section>
            </main>

            <nav className="bottom-nav">
                <button className="bottom-nav-item bottom-nav-item--active">
                    <span className="bottom-nav-icon">♫</span>
                    <span>Library</span>
                </button>

                <button className="bottom-nav-item">
                    <span className="bottom-nav-icon">◷</span>
                    <span>Timeline</span>
                </button>

                <button className="bottom-nav-item">
                    <span className="bottom-nav-icon">○</span>
                    <span>Profile</span>
                </button>
            </nav>
        </div>
    );
}

export default App;
