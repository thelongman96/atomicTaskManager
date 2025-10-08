describe('Home Page', () => {
  it('should load the homepage', () => {
    cy.visit('/');
    cy.contains('Atomic Task Manager'); // adjust based on your UI
  });

  it('clicking add button navigates to create task page', () => {
    cy.visit('/');
    cy.get('[data-cy="add-task-button"]').click();
    cy.contains('New Task').should('exist');
  });

  it('entering task details and submitting adds task to list', () => {
    cy.visit('/');
    cy.get('[data-cy="add-task-button"]').click();
    cy.contains('New Task').should('exist');
    cy.get('[data-cy="title_input"]').type('New Test Task');
    cy.get('[data-cy="description_input"]').type('Task description');
    cy.get('[data-cy="Create_btn"]').click();
    cy.contains('Task created successfully').should('exist');
    cy.contains('New Test Task').should('exist');
  });
});