const {test,expect} = require("@playwright/test")
const ExcelJs = require('exceljs');





async function writeExcel(actualText,changingText,change,path){
    const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(path);
const worksheet = workbook.getWorksheet("Sheet1");
const output = readExcel(worksheet,actualText);
if (output.row === -1) {
    console.log("Text not found in Excel");
    return;
}
const cell = worksheet.getCell(output.row+change.rowChange,output.col+change.colChange);
cell.value = changingText;
await workbook.xlsx.writeFile(path);
}
function readExcel(worksheet,actualText){
     let output = {row:-1,col:-1}
    worksheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,cellNumber)=>{
            if(cell.value === actualText){
                output.row = rowNumber;
                output.col = cellNumber;

            }
         })
    })
    return output;
}
//writeExcel("Apple","999",{rowChange:0,colChange:2},"C:\\Users\\lucky\\Downloads\\download7.xlsx");
test("testing upload and download of excel", async({page})=>{
   await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
   
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole("button", { name: 'Download' }).click()
    ]);

    const path =
        "C:\\Users\\lucky\\Downloads\\download7.xlsx";

    await download.saveAs(path);
    const updateValue = "890"
    const textSearch = 'Apple';
   await writeExcel(textSearch,updateValue,{rowChange:0,colChange:2},path);
   await page.locator("#fileinput").setInputFiles(path);
     const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);



});