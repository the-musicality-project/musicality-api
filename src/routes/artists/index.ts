import { FastifyPluginAsyncTypebox, Type } from '@fastify/type-provider-typebox';
import {spotifySearchArtists} from "./spotify.js";

const artistRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
    fastify.get(
        '/',
        {
            schema: {
                querystring: Type.Object({
                    q: Type.String({ minLength: 1 }),
                }),
            },
        },
        async (request, reply) => {
            const spotifyRes = await spotifySearchArtists(request.query.q);

            if (spotifyRes !== null) {
                return spotifyRes;
            }

            return reply.status(502).send({ error: 'Failed to fetch artist from Spotify.' });
        }
    );
};

export default artistRoutes;