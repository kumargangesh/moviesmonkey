// SearchableInput.jsx
import React, { useState } from 'react';
import "./Style.css";
import IndividualMovie from './IndividualMovie';

const SearchableInput = (props) => {

    const { movies } = props;

    const [movieName, setMovieName] = useState('');
    const [recommendedmovies, setRecommendedMovies] = useState([]);
    const [isMovie, changeIsMovie] = useState(true);

    const filteredMovies = movies.filter(item =>
        item.toLowerCase().includes(movieName.toLowerCase())
    );

    const recommendMovies = () => {
        if (movieName === "") {
            changeIsMovie(false);
        } else {
            const url = "http://localhost:5000/recommendedmovies";
            fetch(url, {
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify(movieName)
            })
                .then((response) => response.json())
                .then((response) => {
                    // setMovies(response.Prediction)
                    console.log(response)
                    setRecommendedMovies(response.Recommended_Movies);
                });
        }
    }

    return (
        <>
            <div className="moviesearch">
                <input
                    type="text"
                    placeholder="Search movie name..."
                    value={movieName}
                    onChange={(e) => {
                        changeIsMovie(true);
                        setMovieName(e.target.value)
                    }}
                    className="movieinput"
                    list='cars'
                    onClick={() => {
                        setMovieName("");
                    }}
                />

                <datalist id="cars" className="movieslist">
                    {filteredMovies.length > 0 ? (
                        filteredMovies.map((item, index) => (
                            <option value={item} />
                        ))
                    ) : (
                        <li style={{
                            padding: '8px',
                            color: '#888'
                        }}>No results found</li>
                    )}
                </datalist>

                <br />

                {/* <button className="recommendbtn" onClick={recommendMovies}>Recommend</button> */}

            </div>

            {/* <h1 className="top5">Top 5 Recommended movies: </h1> */}

            {
                isMovie === false ? 
                    <center><h4 style={{ color : "white" }}>Enter movie name</h4></center>
                :
                    <></>
            }

            <div className="row">
                {
                    recommendedmovies.length > 0 ?
                        recommendedmovies.map(movie => {
                            return (
                                <div className="col-md-4">
                                    <IndividualMovie id={movie[0]} title={movie[1]} tags={movie[2]} />
                                </div>
                            )
                        })
                        :
                        <></>
                }
            </div>
        </>
    );
};

export default SearchableInput;