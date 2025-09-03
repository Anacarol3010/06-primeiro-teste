describe('produto cadastrado', function() {
  beforeEach(function(){
    cy.visit('http://127.0.0.1:5500/produto.html')
})
  it('produto', function() {
        cy.get('#nome').type('Tênis Esportivo')

       cy.get('#descricao').type('Tênis para corrida')

       cy.get('#categoria').type('Calçados')
     
       cy.get('button').click()
       cy.get('#mensagem').should("contain", "Produto cadastrado com sucesso")
    })

})
  