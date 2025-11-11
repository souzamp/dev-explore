// renderiza no navegador
"use client"

//iremos usar hooks
import { useState, useEffect } from "react"

export default function AnimesPage() {

    const [animes, setAnimes] = useState([]);

    const FLG_MOCK = false

    const animesMock = [
        {id:1, nome:"Naruto", genero:"shonem", estrelas: 4},
        {id:2, nome:"Attack on Titan", genero:"luta", estrelas: 4},
        {id:3, nome:"HxH", genero:"ação", estrelas: 5},
        {id:4, nome:"Black Clover", genero:"shonem", estrelas: 4},
        {id:5, nome:"Bleach", genero:"shonem", estrelas: 5}
    ]

    useEffect(() => {
        if(FLG_MOCK){
            console.log("Mockando os dados no frontend")
            setAnimes(animesMock)
            return;
        }

        fetch("http://localhost:8080/animes")
            .then((res) => { return res.json() })
            .then((data) => setAnimes(data))
            .catch((err) => {
                console.warn("Erro ao consumir API Rest.");
                setAnimes(animesMock)
            })
    }, []);

    return (
        <div className="p-6">
            <h1 className="">Listar animes usando (fetch)</h1>
            <ul>
                {animes.map((p) => (
                    <li key={p.id}>
                        {p.nome} - {p.genero} - {p.estrelas}
                    </li>
                ))}
            </ul>
        </div>
    )
}