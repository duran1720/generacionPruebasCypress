describe('Actividad de Generación de Reportes', () => {

  // ej 1 prueba Exitosa 
  it('Ejemplo 1: Login Correcto (Simulado)', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.get('.action-email').type('test@sena.edu.co')
    cy.get('.action-email').should('have.value', 'test@sena.edu.co')
  })

  // ej 2 prueba con Error y captura automática
  it('Ejemplo 2: Validar texto incorrecto', () => {
    cy.visit('https://example.cypress.io')
    // falla y crea captura
    cy.contains('Texto que no existe')
  })

  // ej 3 prueba de Interacción Simple
  it('Ejemplo 3: Navegación de utilidades', () => {
    cy.visit('https://example.cypress.io/utilities')
    cy.contains('Utilities').should('be.visible')
  })
})