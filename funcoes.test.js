const funcoes = require("./funcoes")

test("Verificar se um aluno foi aprovado",function(){
    
    expect(funcoes.alunoAprovado(7)).toBe(true)
     expect(funcoes.alunoAprovado(4)).toBe(false)
    
})

test("Verificar na lista um nome especifico",function(){
    const listaProfessores = funcoes.listaProfessores()
    expect(listaProfessores).toContain('Joana')
    expect(listaProfessores).not.toContain('Carlos')

})

test("Verificar A validação de EMAILS com @",function(){
    const emailCorreto = funcoes.validarEmail("lucas@.com")
    const emailIncorreto = funcoes.validarEmail("lucas.com")
    expect(emailCorreto).toBe(true)
    expect(emailIncorreto).toBe(false)

})

test("Calcular faltas dos alunos",function(){
    expect(funcoes.calcularFaltas(20,5)).toBe("25.00")
})

test("Verificar se o usuario está logado",function(){
    const usuarioCorreto = funcoes.verificarUsuarioLogado("admin")
    const usuarioIncorreto = funcoes.verificarUsuarioLogado("@admin")
    expect(usuarioCorreto).toBe("Você está logado")
    expect(usuarioIncorreto).toBe("Você não está logado")

})
