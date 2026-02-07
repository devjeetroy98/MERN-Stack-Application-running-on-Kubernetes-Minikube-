import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

const addTodo = async (task) => {
  try {
    const response = await axios.post(`${BASE_URL}/todo`, { task })
    return response.data
  } catch (error) {
    console.error('Error adding todo:', error)
    throw error
  }
}

const getTodos = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/todos`)
    return response.data
  } catch (error) {
    console.error('Error fetching todos:', error)
    throw error
  }
}

const getTodoById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/todo/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching todo with id ${id}:`, error)
    throw error
  }
}

const deleteTodo = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/todo/${id}`)    
    } catch (error) {
    console.error(`Error deleting todo with id ${id}:`, error)
    throw error
  } 
}

export { addTodo, getTodos, getTodoById, deleteTodo }