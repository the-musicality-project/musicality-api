import { spotifyKey } from '../../tasks/spotifyApi.js';

type Artist = {
    name: string;
    external_urls: { spotify: string };
};

export async function spotifySearchArtists(query: string) {
    const params = new URLSearchParams({
        q: query,
        type: 'artist',
        market: 'US',
        limit: '5',
    });

    const response = await fetch(`https://api.spotify.com/v1/search?${params}`, {
        headers: {
            Authorization: `Bearer ${spotifyKey}`,
        },
    });

    if (!response.ok) {
        console.error(`Could not search (${response.status})`);
        return null;
    }

    const body: { artists: { items: Artist[] } } = await response.json();
    return body.artists.items;
}