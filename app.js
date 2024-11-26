'use strict';

const express = require('express');
const sqlite = require('sqlite');
const sqlite3 = require('sqlite3');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(multer().none());

// Serve static files from the 'public' directory
app.use(express.static('public'));

// Error codes
const ERROR_CODE = 400;
const ERROR_CODE_404 = 404;
const SERVER_ERROR_CODE = 500;

// Function to get database connection
async function getDBConnection() {
  const db = await sqlite.open({
    filename: 'e_commerce.db', // Database file name
    driver: sqlite3.Database
  });
  return db;
}

// Function to initialize the database using SQL files
async function initializeDatabase() {
  const dbFile = 'e_commerce.db';
  const tablesFile = 'tables.sql';
  const insertFile = 'insert.sql';

  // Check if the database file exists
  if (!fs.existsSync(dbFile)) {
    console.log('Database file does not exist. Initializing...');
    const db = await getDBConnection();

    // Execute tables.sql to create tables
    if (fs.existsSync(tablesFile)) {
      const tablesSQL = fs.readFileSync(tablesFile, 'utf-8');
      await db.exec(tablesSQL);
      console.log('Tables created successfully.');
    } else {
      console.error(`Error: ${tablesFile} not found.`);
      process.exit(1);
    }

    // Execute insert.sql to insert initial data
    if (fs.existsSync(insertFile)) {
      const insertSQL = fs.readFileSync(insertFile, 'utf-8');
      await db.exec(insertSQL);
      console.log('Initial data inserted successfully.');
    } else {
      console.warn(`Warning: ${insertFile} not found. Skipping data insertion.`);
    }

    await db.close();
  } else {
    console.log('Database file already exists. Skipping initialization.');
  }
}

// Initialize database
initializeDatabase().catch((err) => {
  console.error('Error initializing database:', err);
});

app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// Start the server
const port1 = 8000;
const PORT = process.env.PORT || port1;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});