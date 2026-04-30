describe('Login', () => {
  beforeEach(() => {
    cy.visit('/login');
    cy.get('[data-testid="login-btn"]').should('be.visible');
    // Clear any form state from previous tests
    cy.get('[data-testid="email-input"]').clear();
    cy.get('[data-testid="password-input"]').clear();
  });
  it('redirects student to /student/dashboard', () => {
    cy.get('[data-testid="email-input"]').should('be.visible').type('ada@academy.com');
    cy.get('[data-testid="password-input"]').type('Student123!');
    cy.get('[data-testid="login-btn"]').click();
    cy.url().should('include', '/student/dashboard');
  });
  it('redirects admin to /admin/dashboard', () => {
    cy.contains('button', 'Admin').should('be.visible').click();
    cy.get('[data-testid="email-input"]').should('be.visible').clear().type('admin@academy.com');
    cy.get('[data-testid="password-input"]').clear().type('Admin1234!');
    cy.get('[data-testid="login-btn"]').click();
    cy.url().should('include', '/admin/dashboard');
  });
  it('shows error message for wrong credentials', () => {
    cy.intercept('GET', '**/users?email=*', { body: [] }); // no match
    cy.get('[data-testid="email-input"]').should('be.visible').clear().type('wrong@email.com');
    cy.get('[data-testid="password-input"]').clear().type('wrongpass');
    cy.get('[data-testid="login-btn"]').click();
    cy.get('[data-testid="login-error"]').should('be.visible');
  });
});
