async function getBulbasaur() {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon/bulbasaur');
    const bulbasaur = await res.json();

    return bulbasaur;
}

export default async function Home() {
    const bulbasaur = await getBulbasaur();
    console.log("Hi")
    return (
        <div
            className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                {bulbasaur.name}
            </main>
        </div>
    );
}
