import { useState } from "react";
import "./App.css";

export default function App(){
  const [valor, setValor] = useState("");
  return(
    <>
      <main>
        <section>
          <h1>O que está acontecendo?</h1>
          <p>Captura o texto digitado no input, armazena o estado e exibe na <span>.resposta</span></p>
          <input 
            type="text" 
            placeholder="Digite..." 
            value={valor}
            onChange={(e) => setValor(e.target.value)}  
          />
          <p className="resposta">{valor}</p>
        </section>
      </main>
    </>
  );
}