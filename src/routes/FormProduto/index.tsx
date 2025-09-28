import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

type TypeNovo = { titulo:string; quantidade:string; preco:string}

export default function FormProduto(){

    const {id} = useParams()

    const navegacao = useNavigate()

    const [novo, setNovo] = useState<TypeNovo>(
        {titulo: "", quantidade: "",preco: ""}
    )

    let metodo:string = "POST"

    if(id) metodo = "PUT"

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value} = e.target
        setNovo({...novo,[name]: value})
    }

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const produto = {...novo, quantidade: Number(novo.quantidade), preco: Number(novo.preco)}

        fetch(`http://localhost:5000/produto/${id ? id : ""}`,{
            method:metodo,
            headers:{"Content-Type":"Application/json"},
            body: JSON.stringify(produto)
        })
        .then(()=>navegacao('/'))
        .catch(error=>console.log(error))
    }

    useEffect(()=>{
        if(id){
            fetch(`http://localhost:5000/produto/${id}`)
            .then(resp=> resp.json())
            .then(data=>setNovo(data))
            .catch(error=>console.log(error))
        }
    },[id])

    return(
        <div className="max-w-2xl m-auto my-7">
            <h1 className="text-blue-800 text-5xl text-center font-bold mb-8">Formulário Produtos</h1>

            <form className="border-2 border-gray-400 rounded-md p-4"  onSubmit={handleSubmit}>
                <input className="border-2 border-gray-400 rounded-md p-2 w-full mb-1" 
                        type="text" name='titulo' value={novo?.titulo} placeholder="Título" onChange={handleChange}/><br />
                <input className="border-2 border-gray-400 rounded-md p-2 w-full mb-1" 
                        type="number" name='quantidade' value={novo?.quantidade} placeholder="Quantidade" onChange={handleChange}/><br />
                <input className="border-2 border-gray-400 rounded-md p-2 w-full mb-1" 
                        type="number" name='preco' value={novo?.preco} placeholder="Preço" onChange={handleChange} step={0.01}/><br />
                <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-md mr-3" 
                        type="submit">Enviar</button>
                <Link   className="bg-red-500 text-white font-bold py-2 px-4 rounded-md" to="/">Cancelar</Link>
            </form>
            
        </div>
    )
}