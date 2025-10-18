import { useState } from "react";

const Form = () => {
    const [cor, setCor] = useState("red");
    const [email, setEmail] = useState("");


    function submit(e){
        e.preventDefault()
        const form =  e.target

        const formData = new FormData(form);
        const values = Object.fromEntries(formData);
        
        console.log(values)
    }

    function handleValue(e){
        setCor(e.target.value)
    }
    function handleEmail(e){
        setEmail(e.target.value)
    }

    return (
        <>
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", width: "200px", margin: "auto", marginTop: "10rem", backgroundColor: `${cor}` }}>
                <label htmlFor="nome">Digite seu nome: </label>
                <input type="text" id="nome" name="nome" />

                <label htmlFor="email">Digite seu email: </label>
                <input onChange={handleEmail} value={email} type="email" id="email" name="email" />

                <label htmlFor="senha">Digite seu senha: </label>
                <input type="password" id="senha" name="senha" />
                
                <select onChange={handleValue} value={cor} name="selecao" id="selecao">
                    <option value="red">vermelho</option>
                    <option value="blue">azul</option>
                    <option value="green">verde</option>
                </select>
                
                <button>Enviar</button>
            </form>
        </>
    )
}
export default Form