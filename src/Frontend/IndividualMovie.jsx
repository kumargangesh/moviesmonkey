import React from 'react';
import "./Style.css";

export default function IndividualMovie(props) {

    const { id, title, tags } = props;

    return (
        <div className="indimovie">
            <h2>{id}</h2>
            <h4 style={{ fontWeight : "bolder" }}>{title}</h4>
            <p>{(tags).slice(0, 200)}</p>
        </div>
    )
}
