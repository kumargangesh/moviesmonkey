import React, { useEffect, useState } from 'react';

export default function Test() {

    const [movies, setMovies] = useState([]);

    const loadMovies = () => {
        const url = "http://localhost:5000/predict";
        // setIsloading(true);
        // const jsonData = JSON.stringify(formData);
        // Fetch request to the Flask backend
        fetch(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            method: "POST",
            // body: jsonData,
        })
            .then((response) => response.json())
            .then((response) => {
                setMovies(response.Prediction);
                // setIsloading(false);
                // setShowSpan(true);
            });

        // console.log("loaded movies are: "+movies);
    }

    useEffect(() => {
        loadMovies();
    });

    return (
        <div>
            {/* <center><h1>this is Test.jsx</h1></center>
            <button onClick={loadMovies}>Load Movies</button>
            {
                movies.length > 0 ?
                    movies.slice(0, 10).map(movie => {
                        return (
                            <center><p>{movie}</p></center>
                        )
                    })
                    :
                    <></>
            } */}
        </div>
    )
}
