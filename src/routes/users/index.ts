import { FastifyPluginAsyncTypebox, Type } from '@fastify/type-provider-typebox';

const CreateUserSchema = Type.Object({
    name: Type.String({ minLength: 2 }),
    age: Type.Optional(Type.Integer({ minimum: 0 })),
});

const UserResponseSchema = Type.Object({
    id: Type.Integer(),
    name: Type.String(),
    isAdult: Type.Boolean(),
});

const userRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
    fastify.get('/', async () => {
        return [
            { id: 1, name: 'Alex' },
            { id: 2, name: 'Sam' },
        ];
    });

    fastify.post(
        '/',
        {
            schema: {
                body: CreateUserSchema,
                response: {
                    201: UserResponseSchema,
                },
            },
        },
        async (request, reply) => {
            const { name, age } = request.body;

            return reply.code(201).send({
                id: 3,
                name,
                isAdult: age ? age >= 18 : false,
            });
        }
    );
};

export default userRoutes;
