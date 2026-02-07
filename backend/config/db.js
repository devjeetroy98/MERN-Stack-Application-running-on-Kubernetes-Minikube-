import {DatabaseSync}  from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'node:url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');
const dbPath = path.join(dataDir, 'todo.db');

// Create data directory if it doesn't exist
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new DatabaseSync(dbPath);

/**
 * @title Initialize Database
 * @description Sets up the SQLite database and creates the Todo table if it doesn't exist
 * @params {void} - No parameters required
 * @returns {void} - No return value, initializes database as side effect
 */
function initializeDatabase() {
  try {
    // Query sqlite_master table to check if Todo table already exists
    const tableExists = db.prepare(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='Todo'"
    ).all();

    // Verify if table exists by checking array length
    if (tableExists.length === 0) {
      // Create Todo table with id (primary key), task (required text), and createdAt (timestamp) columns
      db.exec(`CREATE TABLE Todo (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);
      // Log success message when table is created
      console.log('Todo table created successfully');
    } else {
      // Log message if table already exists in database
      console.log('Todo table already exists');
    }
  } catch (err) {
    // Catch and log any database initialization errors
    console.error('Error initializing database:', err.message);
  }
}

// Initialize database on startup
initializeDatabase();
// Log confirmation that SQLite database connection is established
console.log('Connected to SQLite database');

/**
 * @title Database Handler Object
 * @description Exports database instance and wrapper methods for executing SQL queries
 * @params {void} - No parameters
 * @returns {Object} Database handler with run, get, and all methods for query execution
 */
export default {
  // Export the raw database instance for direct access if needed
  db,
  /**
   * @title Database Run Method
   * @description Executes a SQL INSERT, UPDATE, or DELETE query and returns change count
   * @params {String} sql - The SQL query to execute
   * @params {Array} params - Array of parameters to bind to the SQL query (default empty array)
   * @returns {Promise} Resolves with object containing changes count, rejects on error
   */
  run: (sql, params = []) => {
    try {
      // Prepare the SQL statement to prevent SQL injection
      const stmt = db.prepare(sql);
      // Execute the prepared statement with provided parameters
      const result = stmt.run(...params);
      // Return promise that resolves with number of rows affected
      return Promise.resolve({ changes: result.changes });
    } catch (err) {
      // Return rejected promise if query execution fails
      return Promise.reject(err);
    }
  },
  /**
   * @title Database Get Method
   * @description Executes a SELECT query and returns the first matching row
   * @params {String} sql - The SQL SELECT query to execute
   * @params {Array} params - Array of parameters to bind to the SQL query (default empty array)
   * @returns {Promise} Resolves with single row object, rejects on error
   */
  get: (sql, params = []) => {
    try {
      // Prepare the SQL statement to prevent SQL injection
      const stmt = db.prepare(sql);
      // Execute the prepared statement and fetch the first row result
      const row = stmt.get(...params);
      // Return promise that resolves with the single row object
      return Promise.resolve(row);
    } catch (err) {
      // Return rejected promise if query execution fails
      return Promise.reject(err);
    }
  },
  /**
   * @title Database All Method
   * @description Executes a SELECT query and returns all matching rows
   * @params {String} sql - The SQL SELECT query to execute
   * @params {Array} params - Array of parameters to bind to the SQL query (default empty array)
   * @returns {Promise} Resolves with array of row objects, rejects on error
   */
  all: (sql, params = []) => {
    try {
      // Prepare the SQL statement to prevent SQL injection
      const stmt = db.prepare(sql);
      // Execute the prepared statement and fetch all matching rows
      const rows = stmt.all(...params);
      // Return promise that resolves with array of all matched rows
      return Promise.resolve(rows);
    } catch (err) {
      // Return rejected promise if query execution fails
      return Promise.reject(err);
    }
  }
};
