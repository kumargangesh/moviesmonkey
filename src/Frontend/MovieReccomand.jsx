import React, { useState, useEffect } from 'react';
import "./Style.css";
import SearchableInput from './SearchableInput';

export default function MovieReccomand() {

    const [movies, setMovies] = useState([]);

    const loadMovies = () => {
        const url = "http://localhost:5000/loadallmovies";
        fetch(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            method: "POST",
            // body: JSON.stringify(movieName),
        })
            .then((response) => response.json())
            .then((response) => {
                setMovies(response.Prediction)
                // console.log(response.Prediction)
            });
    }

    useEffect(() => {
        loadMovies();
    }, []);

    return (
        <div className="headingandinput">
            <h1>Movie Recommender App</h1>
            <SearchableInput movies = {movies} />
        </div>
    )
}
