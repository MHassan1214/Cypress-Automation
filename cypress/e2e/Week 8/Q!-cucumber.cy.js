describe('Excel Data Test', () => {
    it('reads data from Excel file', () => {
      cy.readExcel().then((data) => {
        data.forEach(row => {
          console.log(`Username: ${row.username}, Password: ${row.Password}`);
        });
      });
    });
  });








// const xlsx = require('xlsx');

// module.exports = {
//   e2e: {
//     setupNodeEvents(on, config) {
//       on('task', {
//         readExcelFile() {
//           const workbook = xlsx.readFile('cypress/fixtures/data/testData.xlsx');
//           const sheetName = workbook.SheetNames[0];
//           const sheet = workbook.Sheets[sheetName];
//           const data = xlsx.utils.sheet_to_json(sheet);
//           return data;
//         }
//       });
//     }
//   }
// };