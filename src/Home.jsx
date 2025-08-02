import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom'; 

export default function Home () {
    const [page, setPage] = useState(0);
    const offset = page * 20;

    const fetchPokemon = async (offset) => {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);
        return response.data;
    };


    const { data, isLoading, isError } = useQuery({
        queryKey: ['pokemon', offset],
        queryFn: () => fetchPokemon(offset),
    });

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>Something went wrong!</p>;

    return (
        
        // css version:
        // <div className="page-container">

        //     <div className='container-wrapper'>

        //         <div className="pokemon-container">
        //             {data.results.map((pokemon) => (
        //             <Link
        //                 to={`/pokemon/${pokemon.name}`}
        //                 key={pokemon.name}
        //                 className="pokemon-link"
        //             >
        //                 {pokemon.name}
        //             </Link>
        //             ))}
        //         </div>

        //         <div className="page-change-container">
        //             <button
        //                 onClick={() => setPage((p) => Math.max(p - 1, 0))}
        //                 disabled={page === 0}
        //                 className="nav-button"
        //             >
        //                 Previous
        //             </button>

        //             <span> Page {page + 1} </span>

        //             <button
        //                 onClick={() => setPage((p) => p + 1)}
        //                 disabled={!data.next}
        //                 className="nav-button"
        //             >
        //                 Next
        //             </button>
        //         </div>   

        //     </div>


        // </div>     
        
        
        // tailwind version:

        <div className="min-h-screen min-w-screen flex justify-center items-center flex-col">
            <div className="w-full max-w-[500px]">

                <div className="grid grid-cols-3 gap-4 mb-6">
                    {data.results.map((pokemon) => (
                        <Link
                        to={`/pokemon/${pokemon.name}`}
                        key={pokemon.name}
                        className="text-blue-600 capitalize hover:underline"
                        >
                        {pokemon.name}
                        </Link>
                    ))}
                </div>

                <div className="flex justify-between w-[400px]">
                    <button
                        onClick={() => setPage((p) => Math.max(p - 1, 0))}
                        disabled={page === 0}
                        className="bg-blue-600 text-white px-4 py-1 rounded-[3px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>

                    <span> Page {page + 1} </span>

                    <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={!data.next}
                        className="bg-blue-600 text-white px-4 py-1 rounded-[3px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>

            </div>
        </div>


    )
}