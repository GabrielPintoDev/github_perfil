import { useState } from "react";

import Perfil from "./components/Perfil";
import Formulario from "./components/formulario"
import ReposList from "./components/ReposList"
import styles from "./app.module.css"

function App() {
  const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true);
  const [nomeUsuario, setNomeUsuario] = useState("");

  return (
    <>
      <div className={styles.nomeUsuario}>
        <input className={styles.nomeUsuarioItem} type="text" onBlur={(e) => setNomeUsuario(e.target.value)} placeholder="Digite o usuário"/>
      </div>

      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />
        </>
      )}
      
      {/* {formularioEstaVisivel && (
        <Formulario />
      )}

      <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">toggle form</button> */}
    </>
  )
}

export default App
