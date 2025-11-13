const express = require('express');
const router = express.Router();
const multer = require('multer');
const XLSX = require('xlsx');
const Client = require('../models/Client');
const Volunteer = require('../models/Volunteer');

// Configure multer for file uploads
const upload = multer({ 
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        file.mimetype === 'application/vnd.ms-excel') {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files are allowed'));
    }
  }
});

// Import clients from Excel
router.post('/clients', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    const results = {
      success: 0,
      failed: 0,
      errors: []
    };

    for (let i = 0; i < data.length; i++) {
      try {
        const row = data[i];
        
        // Map Excel columns to client schema
        // Adjust column names based on your Excel format
        const clientData = {
          firstName: row['First Name'] || row['FirstName'] || row['first_name'] || '',
          lastName: row['Last Name'] || row['LastName'] || row['last_name'] || '',
          email: row['Email'] || row['email'] || '',
          phone: row['Phone'] || row['phone'] || '',
          dateOfBirth: row['Date of Birth'] || row['DOB'] || row['date_of_birth'] ? new Date(row['Date of Birth'] || row['DOB'] || row['date_of_birth']) : null,
          gender: row['Gender'] || row['gender'] || '',
          address: {
            street: row['Address'] || row['Street'] || row['address'] || '',
            city: row['City'] || row['city'] || '',
            state: row['State'] || row['state'] || '',
            zipCode: row['Zip'] || row['Zip Code'] || row['zip'] || ''
          },
          status: row['Status'] || row['status'] || 'Active',
          intakeDate: row['Intake Date'] || row['IntakeDate'] ? new Date(row['Intake Date'] || row['IntakeDate']) : new Date()
        };

        if (!clientData.firstName || !clientData.lastName) {
          results.failed++;
          results.errors.push(`Row ${i + 2}: Missing required fields (First Name, Last Name)`);
          continue;
        }

        const client = new Client(clientData);
        await client.save();
        results.success++;
      } catch (error) {
        results.failed++;
        results.errors.push(`Row ${i + 2}: ${error.message}`);
      }
    }

    res.json({
      message: 'Import completed',
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Import volunteers from Excel
router.post('/volunteers', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    const results = {
      success: 0,
      failed: 0,
      errors: []
    };

    for (let i = 0; i < data.length; i++) {
      try {
        const row = data[i];
        
        const volunteerData = {
          firstName: row['First Name'] || row['FirstName'] || row['first_name'] || '',
          lastName: row['Last Name'] || row['LastName'] || row['last_name'] || '',
          email: row['Email'] || row['email'] || '',
          phone: row['Phone'] || row['phone'] || '',
          dateOfBirth: row['Date of Birth'] || row['DOB'] ? new Date(row['Date of Birth'] || row['DOB']) : null,
          address: {
            street: row['Address'] || row['Street'] || '',
            city: row['City'] || row['city'] || '',
            state: row['State'] || row['state'] || '',
            zipCode: row['Zip'] || row['Zip Code'] || ''
          },
          skills: row['Skills'] ? row['Skills'].split(',').map(s => s.trim()) : [],
          status: row['Status'] || row['status'] || 'Active',
          startDate: row['Start Date'] ? new Date(row['Start Date']) : new Date()
        };

        if (!volunteerData.firstName || !volunteerData.lastName || !volunteerData.email) {
          results.failed++;
          results.errors.push(`Row ${i + 2}: Missing required fields`);
          continue;
        }

        const volunteer = new Volunteer(volunteerData);
        await volunteer.save();
        results.success++;
      } catch (error) {
        results.failed++;
        results.errors.push(`Row ${i + 2}: ${error.message}`);
      }
    }

    res.json({
      message: 'Import completed',
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

