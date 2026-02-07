import { useState, useEffect } from 'react'
import { addTodo, getTodos, getTodoById, deleteTodo } from './Service.js'
import Swal from 'sweetalert2'
import { toZonedTime, format as formatTz } from 'date-fns-tz'
import './App.css'

// Convert GMT datetime string to local time
export const convertGMTToLocal = (gmtDateString) => {
  const utcDate = new Date(gmtDateString + ' GMT')
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const localDate = toZonedTime(utcDate, timeZone)
  return formatTz(localDate, 'yyyy-MM-dd hh:mm:ss a', { timeZone })
}

function App() {
  const [activeTab, setActiveTab] = useState('create')
  const [taskName, setTaskName] = useState('')
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos()
  }, [activeTab])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      const data = await getTodos()
      setTodos(data)
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTodo = async () => {
    if (taskName.trim()) {
      try {
        setLoading(true)
        await addTodo(taskName)
        setTaskName('')
        setActiveTab('view')
      } catch (error) {
        console.error('Failed to add todo:', error)
        Swal.fire({
          title: 'Error',
          text: 'Failed to add todo. Please try again.',
          icon: 'error',
          confirmButtonColor: '#9333ea',
        })
      } finally {
        setLoading(false)
      }
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      setLoading(true)
      await deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (error) {
      console.error('Failed to delete todo:', error)
      Swal.fire({
        title: 'Error',
        text: 'Failed to delete todo. Please try again.',
        icon: 'error',
        confirmButtonColor: '#9333ea',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleAddTodo()
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-white/80 shadow-lg border-b border-purple-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">✓</span>
            </div>
            <h1 className="text-3xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              TodoMaster
            </h1>
          </div>
          <p className="text-gray-600 text-sm">Organize your tasks with ease</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 bg-white rounded-lg p-1 shadow-md">
          <button
            onClick={() => setActiveTab('create')}
            className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all duration-300 transform flex items-center justify-center gap-2 ${
              activeTab === 'create'
                ? 'bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">➕</span>
            Create Todo
          </button>
          <button
            onClick={() => setActiveTab('view')}
            className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all duration-300 transform flex items-center justify-center gap-2 ${
              activeTab === 'view'
                ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">📋</span>
            View Todos
          </button>
        </div>

        {/* Create Tab */}
        {activeTab === 'create' && (
          <div className="animate-fade-in">
            <div className="bg-white rounded-xl shadow-xl p-8 border border-purple-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="text-3xl">✏️</span>
                Create a New Todo
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Task Name
                  </label>
                  <textarea
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter your task here... (Press Ctrl+Enter to add)"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all duration-300 resize-none"
                    rows="6"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    💡 Tip: Use Ctrl+Enter for quick submission
                  </p>
                </div>

                <button
                  onClick={handleAddTodo}
                  disabled={!taskName.trim() || loading}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform ${
                    taskName.trim() && !loading
                      ? 'bg-linear-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:scale-105 active:scale-95'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {loading ? 'Adding...' : 'Add Todo'}
                </button>
              </div>

              {/* Motivational Message */}
              {todos.length === 0 && (
                <div className="mt-8 p-6 bg-linear-to-r from-blue-100 to-purple-100 rounded-lg border border-purple-300 text-center">
                  <p className="text-gray-700 font-semibold">
                    🚀 Start by creating your first task!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* View Tab */}
        {activeTab === 'view' && (
          <div className="animate-fade-in">
            {loading ? (
              <div className="bg-white rounded-xl shadow-xl p-12 border border-blue-200 text-center">
                <div className="text-4xl mb-4">⏳</div>
                <p className="text-gray-600">Loading todos...</p>
              </div>
            ) : todos.length === 0 ? (
              <div className="bg-white rounded-xl shadow-xl p-12 border border-blue-200 text-center">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No todos yet
                </h3>
                <p className="text-gray-600">
                  Create your first todo to get started!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span className="text-3xl">📝</span>
                  Your Todos ({todos.length})
                </h2>

                {todos.map((todo, index) => (
                  <div
                    key={todo.id}
                    className="animate-slide-up bg-white rounded-lg shadow-md hover:shadow-xl border-l-4 border-blue-500 p-6 transition-all duration-300 hover:translate-x-2 hover:scale-105"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-lg font-semibold text-gray-800 wrap-break-word">
                          {todo.task}
                        </p>
                        <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                          <span className="text-lg">🕐</span>
                          {convertGMTToLocal(todo.createdAt)}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteTodo(todo.id)}
                        disabled={loading}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-110 active:scale-95 whitespace-nowrap disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-8 p-4 bg-green-100 rounded-lg border border-green-300 text-center">
                  <p className="text-green-700 font-semibold">
                    ✨ Great job! You have {todos.length} active task{todos.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
