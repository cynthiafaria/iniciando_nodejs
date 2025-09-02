const express = require("express")

const app = express()

app.use(express.json())

const TABELA_CURSOS = [
    { Id: 1, nome: "Sistemas de Informação", area: "Tecnologia", modalidade: "Ead"},
    { Id: 2, nome: "Fisioterapia", area: "Saúde", modalidade: "Presencial"},
    { Id: 3, nome: "Enfermagem", area: "Saúde", modalidade: "Presencial"},
    { Id: 4, nome: "Odontologia", area: "Saúde", modalidade: "Presencial"},
]

app.get("/cursos",(request,response)=>{
   const cursos = TABELA_CURSOS;
   return response.json({
    cursos
   })
})

app.get("/cursos-filtro",(request,response)=>{
  
    const { area, modalidade } = request.query
    let resultado = TABELA_CURSOS
    if (area) {
        resultado = resultado.filter(curso => curso.area.toLowerCase() === area.toLowerCase())
    }
    if (modalidade) {
        resultado = resultado.filter(curso => curso.modalidade.toLowerCase() === modalidade.toLowerCase())
    }
    return response.json({
        cursos: resultado
    })
})

app.get("/login",(request,response)=> {
  const usuario = request.headers["usuario"]
  const senha = request.headers["senha"]

  //verifica se os dados foram enviados e estão corretos
  if(!usuario || !senha){
    return response.status(400).json({
      mensagem: "Usuário ou senha não enviados nos headers."
    })
  }

if (usuario !== "aluno1" || senha !== "123456"){
    return response.status(401).json({
      mensagem: "Usuário ou senha inválidos."
    })
  }

  return response.json({
    mensagem: "Login realizado com sucesso!",
    token: "aluno-123",
    usuario: usuario 
  })
})

app.post ("/cursos",(request,response)=>{
  const { nome, area, modalidade } = request.body
  const novoID = TABELA_CURSOS.length + 1
  const novoCurso = {
    Id: novoID,
    nome,
    area,
    modalidade
  }

  TABELA_CURSOS.push(novoCurso)
  return response.json({novoCurso})
})

app.put("/cursos/:id",(request,response)=>{
  const { id } = request.params
  const { nome, area, modalidade } = request.body
  const curso = TABELA_CURSOS.find(curso => curso.Id === parseInt(id))
  if (!curso) {
    return response.status(404).json({ 
      mensagem: "Curso não encontrado." 
    })
  }

  if (nome) curso.nome = nome
  if (area) curso.area = area
  if (modalidade) curso.modalidade = modalidade

  return response.json({
    mensagem: "Curso atualizado com sucesso!",
    curso
  })

})

app.delete("/cursos/:id",(request,response)=>{
  const { id } = request.params
  const index = TABELA_CURSOS.findIndex(curso => curso.Id === parseInt(id))
  
  if (index === -1) {
    return response.status(404).json({ 
      mensagem: "Curso não encontrado!" 
    })
  }

  const cursoRemovido = TABELA_CURSOS.splice(index, 1)
  return response.json({
    mensagem: "Curso deletado com sucesso!",
    curso: cursoRemovido[0]
  })

})

app.listen(3333);