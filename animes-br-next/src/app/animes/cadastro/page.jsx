"use client"

//hook
import { useState, useEffect } from "react"
import api from "@/services/api"


export default function CadastroPage() {

    const [animes, setAnime] = useState({ nome: "", genero: "" });
    const [mensagem, setMensagem] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/animes", animes)

            setMensagem(`Anime salvo com sucess! ${res.data.nome}`)
            setAnime({ nome: "", genero: "" })

        } catch (err) {
            console.warn("Erro ao tentar salvar um novo animes");
            setMensagem("Erro ao salvar animes!")
        }

    }


    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Cadastrar Animes (axios)</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-64">
                <input
                    type="text"
                    placeholder="Digite o none"
                    value={animes.nome}
                    required="true"
                    onChange={(e) => setAnime({ ...animes, nome: e.target.value })}
                    className="border p-2"
                />
                <br />
                <br />
                <input
                    type="text"
                    placeholder="Digite o gênero"
                    value={animes.genero}
                    onChange={(e) => setAnime({ ...animes, genero: e.target.value })}
                    className="border p-2"
                />
                <button type="submit" className="bg-blue-600 text-white p-2 rounded">
                    Salvar
                </button>
            </form>
            {mensagem && <p className="mt-3 text-green-600">{mensagem}</p>}
        </div>
    )
}