import type { Album } from '../types/music';

export const albums: Album[] = [
    {
        id: 'where-the-heart-feels-at-home',

        title: 'Where the Heart Feels at Home',
        artist: 'DreamWalker',

        year: 2026,

        type: 'album',
        status: 'in-progress',

        description: 'A journey through memory, identify, love and the search for a place that feels like home.',

        tracks: [
            {
                id: 'myself',
                title: 'Myself',
                trackNumber: 1,
                status: 'writing',
            },
            {
                id: 'before-the-sleep',
                title: 'Before the Sleep',
                trackNumber: 2,
                status: 'writing',
            },
            {
                id: 'where-the-heart-feels-at-home',
                title: 'Where the Heart Feels at Home',
                trackNumber: 3,
                status: 'writing',
            },
            {
                id: 'still-walking',
                title: 'Still Walking',
                trackNumber: 4,
                status: 'idea',
            },
            {
                id: 'always-becoming',
                title: 'Always Becoming',
                trackNumber: 5,
                status: 'idea',
            },
            {
                id: 'built-by-curiosity',
                title: 'Built By Curiosity',
                trackNumber: 6,
                status: 'idea',
            },
            {
                id: 'the-journey-continues',
                title: 'The Journey Continues',
                trackNumber: 7,
                status: 'idea',
            },
            {
                id: 'finding-home-along-the-way',
                title: 'Finding Home Along the Way',
                trackNumber: 8,
                status: 'writing',
            },
            {
                id: 'a-place-within',
                title: 'A Place Within',
                trackNumber: 9,
                status: 'writing',
            },
            {
                id: 'a-light-in-the-night',
                title: 'A Light In the Night',
                trackNumber: 10,
                status: 'writing',
            },
            {
                id: 'brightest-memories',
                title: 'Brightest Memories',
                trackNumber: 11,
                status: 'writing',
            },
            {
                id: 'this-is-the-ideal-life-i-have-seen',
                title: 'This Is the Ideal life I Have Seen',
                trackNumber: 12,
                status: 'writing',
            },
            {
                id: 'through-my-heart',
                title: 'Through My Heart',
                trackNumber: 13,
                status: 'writing',
            },
            {
                id: 'in-the-depths-live-beautiful-worlds',
                title: 'In the Depths Live Beautiful Worlds',
                trackNumber: 14,
                status: 'writing',
            },
            {
                id: 'my-love-will-never-die',
                title: 'My Love Will Never Die',
                trackNumber: 15,
                status: 'writing',
                isBonusTrack: true,
            },
            {
                id: 'all-our-memories-born',
                title: 'All Our Memories Born',
                trackNumber: 16,
                status: 'writing',
                isBonusTrack: true,
            },
        ],
    },

    {
        id: 'beneath-the-skin',

        title: 'Beneath the Skin',
        artist: 'DreamWalker',

        year: 2026,

        type: 'single',
        status: 'in-progress',

        description: 'a standalone of the story beyond Where the Heart Feels at Home.',

        tracks: [
            {
                id: 'beneath-the-skin',
                title: 'Beneath the Skin',
                trackNumber: 1,

                status: 'writing',
                isSingle: true,
            },
        ],
    },

    {
        id: 'dreamer',

        title: 'Dreamer',
        artist: 'DreamWalker',

        year: 2026,

        type: 'single',
        status: 'in-progress',

        description: 'a standalone of the story beyond Beneath the Skin.',

        tracks: [
            {
                id: 'dreamer',
                title: 'Dreamer',
                trackNumber: 1,

                status: 'writing',
                isSingle: true,
            },
        ],
    },
];