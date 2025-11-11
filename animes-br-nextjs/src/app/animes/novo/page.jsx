"use client"

import api from "@/services/api"
import { useState } from "react"

export default function NovoAnimePage() {

    const [anime, setAnime] = useState({ nome: "", genero: "" });
    const [mensagem, setMensagem] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const res = await api.post("/animes", anime);

            setMensagem(`Animes cadastro com sucesso: ${res.data.nome}`);
            setAnime({nome:"", genero:""});
        }
        catch(erro){
            console.erro(erro)
            setMensagem("Erro ao salvar anime!")
        }
    };

    return (
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Cadastrar Animes (axios)</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-64">
            <input
              type="text"
              placeholder="Nome"
              value={anime.nome}
              onChange={(e) => setAnime({ ...anime, nome: e.target.value })}
              className="border p-2"
            />
            <input
              type="text"
              placeholder="Gênero"
              value={anime.genero}
              onChange={(e) => setAnime({ ...anime, genero: e.target.value })}
              className="border p-2"
            />
            <button type="submit" className="bg-blue-600 text-white p-2 rounded">
              Salvar
            </button>
          </form>
          {mensagem && <p className="mt-3 text-green-600">{mensagem}</p>}
        </div>
      );
}