import { useState, useEffect} from "react";

import styles from "./ReposList.module.css";

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        setEstaCarregando(true);
        setErro(null);

        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
        .then ((res) => {
            if (!res.ok) {
                throw new Error("Usuário não encontrado");
            }
            return res.json();
        })
        .then((resJson) => {
            setTimeout(() => {
                setEstaCarregando(false);
                setRepos(resJson);
            }, 1500);
        })
        .catch((err) => {
            setEstaCarregando(false);
            setErro(err.message);
        })
    }, [nomeUsuario])

    return (
        <div className="container">
            {estaCarregando ? (
                <h1>Carregando...</h1>
            ) : erro ? (
                <h2 style={{ color: "red" }}>{erro}</h2>
            ) : (
            <ul className={styles.list}>
                {/* {repos.map(repositorio => ( */}
                {repos.map(({ id, name, language, html_url}) => (
                    <li key={id} className={styles.listItem}>
                        <div className={styles.itemName}>
                            <b>Nome:</b>
                            {name}
                        </div>
                        <div className={styles.itemLanguage}>
                            <b>Linguagem:</b>
                            {language}
                        </div>
                        <a className={styles.itemLink} target="_blank" rel="noreferrer" href={html_url}>Visitar no Github</a>
                    </li>
                ))}
            </ul>
            )}
        </div>
    )
}

export default ReposList;