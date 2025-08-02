import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';


export default function PokemonDetails() {
    const { pokemonName } = useParams();

    const fetchPokemon = async (name) => {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
        return response.data;
    };

    const { data, isLoading, isError } = useQuery({
        queryKey: ['pokemon', pokemonName],
        queryFn: () => fetchPokemon(pokemonName),
    });

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>Something went wrong!</p>;

    return (
        // css version:

        // <div className='container'>
        //     <div className='card'>
        //         <h1>{data.name}</h1>
        //         <img
        //             src={data.sprites.front_default}
        //             alt={data.name}
        //         />
        //         <p>Height: {data.height}</p>
        //         <p>Weight: {data.weight}</p>
        //     </div>
        // </div>


        // tailwindcss:
        
        <div className="min-h-screen min-w-screen flex justify-center items-center">
            <div className="shadow-[5px_5px_10px_rgba(0,0,0,0.2)] rounded-[12px] w-[300px] text-center p-3">
                <h1 className="font-bold capitalize">{data.name}</h1>
                <img
                src={data.sprites.front_default}
                alt={data.name}
                className="block mx-auto"
                />
                <p>Height: {data.height}</p>
                <p>Weight: {data.weight}</p>
            </div>
        </div>



    );
}