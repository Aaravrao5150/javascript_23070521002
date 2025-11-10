const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const folderPath = path.join(__dirname, 'STU_REG_FORM');
const filePath = path.join(folderPath, 'DATA.xlsx');

// Mock student data
const mockData = [
  {
    name: 'John Doe',
    email: 'john.doe@example.com',
    dob: '2000-05-15',
    gender: 'Male',
    course: 'CS'
  },
  {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    dob: '1999-08-22',
    gender: 'Female',
    course: 'BA'
  },
  {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    dob: '2001-03-10',
    gender: 'Other',
    course: 'GD'
  }
];

// Ensure folder exists
if (!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath, { recursive: true });
}

// Create new workbook and worksheet
const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.json_to_sheet(mockData);
XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

// Write to file
XLSX.writeFile(workbook, filePath);

console.log('Mock DATA.xlsx created successfully at:', filePath);