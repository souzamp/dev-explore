"use client"

// iremos usar novamente hook
import { useState } from "react"
import api from "@/services/api"


export default function NovoAnimePage() {

    const [anime, setAnime] = useState({ nome: "", genero: "", estrelas: 0 });
    const [mensagem, setMensagem] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/animes", anime)

            setMensagem(`Anime salvo com sucesso: ${res.data.nome}`)
            setAnime({ nome: "", genero: "" })

        } catch (err) {
            console.error(err)
            setMensagem("Erro ao salvar novo anime!")
        }
    }

    return (
        <div>
            <h1>Cadastrar um novo anime usando (Axios)</h1>

            <form onSubmit={handleSubmit}>
                <br />
                <br />
                <input
                    placeholder="Digite o nome"
                    value={anime.nome}
                    onChange={(e) => setAnime({ ...anime, nome: e.target.value })}
                    type="text"
                    className="bold p-2"
                />
                
                <br />
                <br />
                <input
                    placeholder="Digite o gênero"
                    value={anime.genero}
                    onChange={(e) => setAnime({ ...anime, genero: e.target.value })}
                    type="text"
                    className="bold p-2"
                />

                <br />
                <br />
                <input
                    placeholder="Digite o gênero"
                    value={anime.estrelas}
                    onChange={(e) => setAnime({ ...anime, estrelas: e.target.value })}
                    type="number"
                    className="bold p-2"
                />

                <br />
                <br />
                <button type="submit" onChange={handleSubmit}>Salvar</button>
            </form>

            {mensagem && <p>{mensagem}</p>}

        </div>
    )
}