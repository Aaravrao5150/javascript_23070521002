const express = require('express');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors()); // Enable CORS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Serve static files

const folderPath = path.join(__dirname, 'STU_REG_FORM');

// Ensure folder exists
if (!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath, { recursive: true });
}

app.post('/save-registration', (req, res) => {
  const data = req.body;
  const filePath = path.join(folderPath, 'DATA.xlsx');

  try {
    let workbook;
    let worksheet;

    if (fs.existsSync(filePath)) {
      // Load existing workbook
      workbook = XLSX.readFile(filePath);
      worksheet = workbook.Sheets['Sheet1'];

      // Convert new data to sheet and append to existing data
      const newData = XLSX.utils.sheet_add_json(worksheet, [data], { origin: -1 }); // -1 appends to the bottom
      workbook.Sheets['Sheet1'] = newData;
    } else {
      // Create new workbook and worksheet for the first entry
      workbook = XLSX.utils.book_new();
      worksheet = XLSX.utils.json_to_sheet([data]);
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    }

    // Write the updated workbook back to file
    XLSX.writeFile(workbook, filePath);

    res.json({ message: 'Data saved successfully' });
  } catch (error) {
    console.error('Error saving data:', error);
    res.status(500).json({ message: 'Error saving data' });
  }
});

app.get('/get-excel', (req, res) => {
  const filePath = path.join(folderPath, 'DATA.xlsx');

  try {
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Excel file not found' });
    }

    res.sendFile(filePath);
  } catch (error) {
    console.error('Error sending Excel file:', error);
    res.status(500).json({ message: 'Error sending Excel file' });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));