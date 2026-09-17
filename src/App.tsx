import {useState} from 'react';

import AlbumCard from './components/AlbumCard';
import AlbumPage from './pages/AlbumPage';

import {albums} from './data/albums';

import type {Album} from './types/music';


function App() {
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

    const selectedAlbumIndex = selectedAlbum
        ? albums.findIndex(
            (album) => album.id === selectedAlbum.id,
        )
        : -1;

    if (selectedAlbum) {
        return (
            <div className="app">
                <AlbumPage
                    album={selectedAlbum}
                    coverVariant={getCoverVariant(
                        selectedAlbumIndex,
                    )}
                    onBack={() => setSelectedAlbum(null)}
                />
            </div>
        );
    }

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
                            <AlbumCard
                                key={album.id}
                                album={album}
                                coverVariant={getCoverVariant(index)}
                                onClick={() => setSelectedAlbum(album)}
                            />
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

export default App;
