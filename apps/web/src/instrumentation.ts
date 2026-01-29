

export async function register() {
    if (process.env.NEXT_RUNTIME === 'nodejs') {
        const { helloWorld } = await import('@repo/example');
        type NamedDictionary = import('@repo/example').NamedDictionary;
        const example: NamedDictionary = { name: 'world' };
        console.log(`Using type from example package for: ${example.name}`);

        helloWorld();

        const { server } = await import('./mocks/node');
        server.listen({onUnhandledRequest: 'bypass'});
    }
}
