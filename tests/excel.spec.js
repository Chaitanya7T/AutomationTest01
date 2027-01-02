const {test} = require('@playwright/test');
const exceljs = require('exceljs');

test('excel', async () =>
{
    const workbook = new exceljs.Workbook();
    await workbook.xlsx.readFile('D:\\ProjectOne\\utils\\test.xlsx');
    const worksheet = workbook.getWorksheet('Sheet1');
    const row = worksheet.getRow(2);
    console.log(row.getCell(1).value);
    console.log(row.getCell(2).value);
    
    row.getCell(1).value = 'chintogowda@gmail.com';
    row.getCell(2).value = 'Chaitanya@1';
    await workbook.xlsx.writeFile('D:\\ProjectOne\\utils\\test.xlsx');
})