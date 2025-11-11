import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Aula de Framework!</h1>
        <p>Aula prática. Configurando ambiente e criando primeiro projeto com Next.js!</p>


        <input type="text" placeholder="Digite seu nome" />
        <input type="text" placeholder="Digite sua senha" />

        
        <button>SALVAR</button>
      </main>
    </div>
  );
}
