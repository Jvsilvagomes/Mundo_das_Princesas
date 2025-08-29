import express from "express";
import princesas from "./src/data/princesas.js";

const serverPort = 3001;
const app = express().use(express.json());
// tela inicial do servidor
app.get('/', (req, res) => {
  res.send(`
    <div style="
      background: linear-gradient(135deg, #56b4dcff, #3949ab);
      color: white;
      padding: 50px;
      text-align: center;
      font-family: 'Georgia', serif;
      min-height: 100vh;
      margin: 0;
    ">
      <h1 style="
        font-size: 3rem;
        color: #de5ad5ff;
        text-shadow: 2px 2px 4px rgba(158, 35, 215, 0.5);
        margin-bottom: 20px;
      ">
         👑Bem-vindo ao Mundo das princesas!👑
      </h1>`
    );
});

// criação da rota Princesas
app.get("/princesas", (req,res) =>{
    res.json(princesas);
});

// criação da rota id
app.get("/princesas/id/:id", (req,res) =>{
    let id = req.params.id;
    id = parseInt(id);
    const princesa = princesas.find(b => b.id === id);
    if (princesas){
        res.status(200).json(princesa);
    } else {
         res.status(404).json({
            error: "id de princesa não reconhecido"
         });
    }
});

// criação da rota nomes

app.get("/princesas/nome/:nome", (req,res) =>{
    let nome = req.params.nome.toLowerCase();
    const princesasEncontradas = princesas.filter (p => p.nome.toLowerCase().includes(nome));
    if(princesasEncontradas.length > 0){
        res.status(200).json(princesasEncontradas);
    } else {
        res.status(404).json({
            mensagem: "Nome de princesa não encontrado!"
         });
     }
});

// Rota dos reinos

app.get("/princesas/reino/:reino", (req,res) =>{
    let reino = req.params.reino;
    const princesaReino = princesas.filter(p => p.reino.toLowerCase().includes(reino));
    if(princesaReino.length > 0){
        res.status(200).json(princesaReino);
    } else {
        res.status(404).json({
            mensagem: "Reino de princesa não encontrado"
        });
    }
});

// rota das princesas ativas 
app.get("/princesas/ativas/nao", (req, res) => {
  const resultado = princesas.filter(b => !b.ativa);
  if(resultado) {
    res.status(200).json(resultado);
  } else {
    res.status(404) ({
      mensagem: "Nenhum princesas encontrado!"
    })
  }
});


// iniciar servidor
app.listen(serverPort, () =>{
    console.log(`Mundinho das princesas iniciado em: http://localhost:${serverPort}`);
    console.log("Pronto para receber novas princesas!");
})


