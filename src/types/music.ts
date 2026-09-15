export type ReleaseType = 'album' | 'single' | 'ep';

export type ReleaseStatus =
    | 'idea'
    | 'in-progress'
    | 'completed'
    | 'released';

export type TrackStatus =
    | 'idea'
    | 'writing'
    | 'demo'
    | 'finished'
    | 'released';

export interface Track {
    id: string;

    title: string;
    trackNumber: number;

    duration?: string;

    lyrics?: string;
    story?: string;
    notes?: string;

    status: TrackStatus;

    isBonusTrack?: boolean;
    isSingle?: boolean;

    createdAt?: string;
}

export interface Album {
    id: string;

    title: string;
    artist: string;

    year: number;

    type: ReleaseType;
    status: ReleaseStatus;

    description?: string;

    cover?: string;

    tracks: Track[];
}