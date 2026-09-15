import './App.css'
import {albums} from './data/albums.ts';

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

                        <span>{albums.length} {albums.length === 1 ? 'release' : 'releases'}</span>
                    </div>

                    <div className="album-list">
                        {albums.map((album, index) => (
                            <article className="album-card" key={album.id}>
                                <div
                                    className={`album-cover album-cover--${getCoverVariant(index)}`}
                                >
                                    <span>{album.artist}</span>
                                </div>

                                <div className="album-info">
                                    <h3>{album.title}</h3>

                                    <p>
                                        {getAlbumMeta(album)}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            <nav className="bottom-nav">
                <button className="bottom-nav-item bottom-nav-item--active" type="button">
                    <span className="bottom-nav-icon">♫</span>
                    <span>Library</span>
                </button>

                <button className="bottom-nav-item" type="button">
                    <span className="bottom-nav-icon">◷</span>
                    <span>Timeline</span>
                </button>

                <button className="bottom-nav-item" type="button">
                    <span className="bottom-nav-icon">○</span>
                    <span>Profile</span>
                </button>
            </nav>
        </div>
    );
}

function getCoverVariant(index: number) {
    const variants = ['home', 'skin', 'future'];

    return variants[index % variants.length];
}

function getAlbumMeta(album: (typeof albums)[number]) {
    if (album.status === 'idea') {
        return `${album.tracks.length}`;
    }

    const type =
        album.type === 'album'
            ? 'Album'
            : album.type === 'single'
                ? 'Single'
                : 'EP';

    return `${album.year} • ${type} • ${album.tracks.length} ${
        album.tracks.length === 1 ? 'track' : 'tracks'
    }`;
}

export default App;
