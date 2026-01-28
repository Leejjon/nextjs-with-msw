import {setupServer} from 'msw/node';
import {http, HttpResponse} from 'msw';

const handlers = [
    http.get('https://pokeapi.co/api/v2/pokemon/bulbasaur', () => {
        return HttpResponse.json({name: 'squirtle'});
    }),
];

export const server = setupServer(...handlers);

export async function startMocking() {
    if (process.env.NEXT_RUNTIME === 'nodejs') {
        const {server} = await import('../mocks/node');
        server.listen({onUnhandledRequest: 'bypass'});
    }
}
