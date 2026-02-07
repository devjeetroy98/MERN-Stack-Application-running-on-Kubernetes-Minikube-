import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import dbConfig from './config/db.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

const { run, get, all } = dbConfig;


/**
 * @title Root Endpoint - Health Check
 * @description Returns a welcome message and confirms the backend server is running
 * @params {Object} req - Express request object
 * @params {Object} res - Express response object
 * @returns {String} Welcome message with server port information
 */
app.get('/', (req, res) => {
  // Return 200 OK status with welcome message and current port
  res.status(200).send(`Hello from the backend! Server is running on port ${process.env.PORT || 3000}`);
});


/**
 * @title Health Check Endpoint
 * @description Checks if the server is running and responsive
 * @params {Object} req - Express request object
 * @params {Object} res - Express response object
 * @returns {Object} JSON object with status and health message
 */
app.get('/health', (req, res) => {
  // Return 200 OK status with health check confirmation
  res.status(200).json({ status: 'OK', message: 'Server is healthy' });
});


/**
 * @title Get All Todos
 * @description Retrieves all todo items from the database, sorted by creation date in descending order
 * @params {Object} req - Express request object
 * @params {Object} res - Express response object
 * @returns {Array} Array of all todo objects with id, task, and createdAt properties
 */
app.get('/todos', async (req, res) => {
  try {
    // Query database to fetch all todos, ordered by most recently created first
    const todos = await all('SELECT * FROM Todo ORDER BY createdAt DESC');
    // Return 200 OK status with the array of todos
    res.status(200).json(todos);
  } catch (err) {
    // Log error details to console for debugging
    console.error('Error fetching todos:', err.message);
    // Return 500 Internal Server Error with error message
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});


/**
 * @title Get Todo by ID
 * @description Retrieves a single todo item by its unique identifier
 * @params {Object} req - Express request object with id parameter in URL
 * @params {Object} res - Express response object
 * @params {Number} id - The unique identifier of the todo item to retrieve
 * @returns {Object} Single todo object with id, task, and createdAt properties
 */
app.get('/todo/:id', async (req, res) => {
  // Extract the todo id from the URL parameters
  const { id } = req.params;
    try {
        // Query database to fetch a single todo by its id
        const todo = await get('SELECT * FROM Todo WHERE id = ?', [id]);
        // Check if todo was found in database
        if (todo) {
            // Return 200 OK status with the found todo
            res.status(200).json(todo);
        } else {
            // Return 404 Not Found if todo doesn't exist
            res.status(404).json({ error: 'Todo not found' });
        }
    } catch (err) {
        // Log error details to console for debugging
        console.error('Error fetching todo:', err.message);
        // Return 500 Internal Server Error with error message
        res.status(500).json({ error: 'Failed to fetch todo' });
    }
});


/**
 * @title Create New Todo
 * @description Creates a new todo item and stores it in the database
 * @params {Object} req - Express request object with task in request body
 * @params {Object} res - Express response object
 * @params {String} task - The todo task description to be created (required)
 * @returns {Object} Created todo object with id and task properties
 */
app.post('/todo', async (req, res) => {
  // Extract the task from the request body
  const { task } = req.body;
    // Validate that task is provided and not empty
    if (!task) {
        return res.status(400).json({ error: 'Task is required' });
    }
    try {
        // Insert new todo record into the database with the provided task
        const result = await run('INSERT INTO Todo (task) VALUES (?)', [task]);
        // Return 201 Created status with the new todo id and task
        res.status(201).json({ id: result.changes, task });
    } catch (err) {
        // Log error details to console for debugging
        console.error('Error creating todo:', err.message);
        // Return 500 Internal Server Error with error message
        res.status(500).json({ error: 'Failed to create todo' });
    }
});

/**
 * @title Delete Todo by ID
 * @description Deletes a todo item from the database by its unique identifier
 * @params {Object} req - Express request object with id parameter in URL
 * @params {Object} res - Express response object
 * @params {Number} id - The unique identifier of the todo item to delete
 * @returns {Object} JSON object with success message or error message if not found
 */
app.delete('/todo/:id', async (req, res) => {
  // Extract the todo id from the URL parameters
  const { id } = req.params;
    try {
        // Delete the todo record from the database by its id
        const result = await run('DELETE FROM Todo WHERE id = ?', [id]);
        // Check if any record was deleted (changes > 0)
        if (result.changes > 0) {
            // Return 200 OK status with success message
            res.status(200).json({ message: 'Todo deleted successfully' });
        }
        else {
            // Return 404 Not Found if no record was deleted (todo doesn't exist)
            res.status(404).json({ error: 'Todo not found' });
        }
    } catch (err) {
        // Log error details to console for debugging
        console.error('Error deleting todo:', err.message);
        // Return 500 Internal Server Error with error message
        res.status(500).json({ error: 'Failed to delete todo' });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});  