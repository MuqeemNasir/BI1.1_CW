import { useState } from "react";
import useFetch from "../useFetch";


const Movies = () => {
    const [successMessage, setSuccessMessage] = useState("")
    const {data, loading, error} = useFetch("/movies")
    // console.log(data)

    const handleDelete = async(movieId) => {
        try{
            const response = await fetch(`/movies/${movieId}`,
                {method: 'DELETE'},
            )
            if(!response.ok){
                throw new Error("failed to delete movie.")
            }
            const deleted = await response.json()
            if(deleted){
                setSuccessMessage("Movie deleted Successfully.")
                window.location.reload()
            }
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div>
            <ul>
                {data?.map((movie) => (
                    <li key={movie._id}>{movie.title} <button onClick={() => handleDelete(movie._id)}>Delete</button></li>
                ))}
            </ul>
            <p>{successMessage}</p>
        </div>
    )
}

export default Movies