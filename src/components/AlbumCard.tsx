import type { Album } from '../types/music';

interface AlbumCardProps {
    album: Album;
    coverVariant: string;
    onClick: () => void;
}

function AlbumCard({ album, coverVariant, onClick }: AlbumCardProps) {
    return (
        <button
            className="album-card"
            type="button"
            onClick={onClick}
        >
            <div
                className={`album-cover album-cover--${coverVariant}`}
            >
                <span>{album.artist}</span>
            </div>

            <div className="album-info">
                <h3>{album.title}</h3>

                <p>{getAlbumMeta(album)}</p>
            </div>
        </button>
    );
}

function getAlbumMeta(album: Album) {
    if (album.status === 'idea') {
        return `${album.tracks.length} ${
            album.tracks.length === 1 ? 'idea' : 'ideas'
        }`;
    }

    const type = {
        album: 'Album',
        single: 'Single',
        ep: 'EP',
    }[album.type];

    return `${album.year} • ${type} • ${album.tracks.length} ${
        album.tracks.length === 1 ? 'track' : 'tracks'
    }`;
}

export default AlbumCard;