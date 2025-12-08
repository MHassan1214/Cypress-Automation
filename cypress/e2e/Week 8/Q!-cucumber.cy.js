describe('Excel Data Test', () => {
    it('reads data from Excel file', () => {
      cy.readExcel().then((data) => {
        data.forEach(row => {
          console.log(`Username: ${row.username}, Password: ${row.Password}`);
        });
      });
    });
  });








