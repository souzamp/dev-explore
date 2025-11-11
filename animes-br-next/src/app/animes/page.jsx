"use client"

//hook
import { useState, useEffect } from "react";

export default function AnimesPage() {

    const [animes, setAnimes] = useState([]);

    const USE_MOCK = false;

    const mockAnimes = [
        { id: 1, nome: "Naruto", genero: "Ação" },
        { id: 2, nome: "Attack on Titan", genero: "Fantasia sombria" },
        { id: 3, nome: "One Piece", genero: "Aventura" },
        { id: 4, nome: "Demon Slayer", genero: "Ação" },
    ];

    // encapsulando o fetch no useEffect
    useEffect(() => {
        if (USE_MOCK) {
            console.log("⚙️ Usando dados mockados (modo offline).");
            setAnimes(mockAnimes);
            return;
        }

        fetch("http://localhost:8080/animes")
            .then((res) => {
                if (!res.ok) throw new Error("Erro na api")
                return res.json();
            })
            .then((data) => { setAnimes(data) })
            .catch((err) => {
                console.warn("Erro ao consultar a api bachend")
                setAnimes(mockAnimes)
            })
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Listagem dos animes (fetch)</h1>

            <ul>
                {animes.map((p) => (
                    <li key={p.id}>
                        {p.nome} - {p.genero}
                    </li>)
                )}
            </ul>
        </div>
    )
}