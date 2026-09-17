import type {Album} from '../types/music';

interface AlbumPageProps {
    album: Album;
    coverVariant: string;
    onBack: () => void;
}

function AlbumPage({
                       album,
                       coverVariant,
                       onBack,
                   }: AlbumPageProps) {
    return (
        <main className="album-page">
            <header className="album-page-header">
                <button
                    className="back-button"
                    type="button"
                    onClick={onBack}
                    aria-label="Back to library"
                >
                    ←
                </button>

                <span>Album</span>

                <div className="header-spacer"/>
            </header>

            <section className="album-hero">
                <div
                    className={`album-cover album-page-cover album-cover--${coverVariant}`}
                >
                    <span>{album.artist}</span>
                </div>

                <div className="album-page-info">
                    <span className="album-type">
                        {getReleaseType(album)}
                    </span>

                    <h1>{album.title}</h1>

                    <p className="album-artist">
                        {album.artist}
                    </p>

                    <p className="album-meta">
                        {album.year} • {album.tracks.length}{' '}
                        {album.tracks.length === 1 ? 'track' : 'tracks'}
                    </p>
                </div>
            </section>

            {album.description && (
                <section className="album-description">
                    <span className="section-label">
                        About
                    </span>

                    <p>{album.description}</p>
                </section>
            )}

            <section className="tracklist-preview">
                <div className="tracklist-header">
                    <div>
                        <span className="section-label">
                            Music
                        </span>

                        <h2>Tracklist</h2>
                    </div>

                    <span className="track-count">
                        {album.tracks.length}
                    </span>
                </div>

                <div className="track-preview-list">
                    {album.tracks.slice(0, 4).map((track) => (
                        <div
                            className="track-preview"
                            key={track.id}
                        >
                            <span className="track-number">
                                {String(track.trackNumber).padStart(2, '0')}
                            </span>

                            <span className="track-title">
                                {track.title}
                            </span>
                        </div>
                    ))}
                </div>

                <button
                    className="open-tracklist-button"
                    type="button"
                >
                    <span>Open tracklist</span>
                    <span>↑</span>
                </button>
            </section>
        </main>
    );
}

function getReleaseType(album: Album) {
    if (album.type === 'single') {
        return 'Single';
    }

    if (album.type === 'ep') {
        return 'EP';
    }

    return 'Album';
}

export default AlbumPage;