import { useState, useEffect } from 'react'
import './App.css'
import { userAPI, taskAPI } from './services/api'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [tasks, setTasks] = useState([])
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDeadline, setTaskDeadline] = useState('')
  const [taskPriority, setTaskPriority] = useState('medium')
  const [taskCategory, setTaskCategory] = useState('')
  
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editDeadline, setEditDeadline] = useState('')
  const [editPriority, setEditPriority] = useState('medium')
  const [editCategory, setEditCategory] = useState('')

  // Load tasks when user is authenticated
  useEffect(() => {
    if (isAuthenticated && userId) {
      loadTasks()
    }
  }, [isAuthenticated, userId, filter])

  const loadTasks = async () => {
    try {
      setLoading(true)
      setError('')
      const filterParam = filter !== 'all' ? filter : null
      const tasksData = await taskAPI.getAll(userId, filterParam)
      setTasks(tasksData)
    } catch (err) {
      setError(err.message || 'Failed to load tasks')
      console.error('Error loading tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async (e) => {
    e.preventDefault()
    if (username && password) {
      try {
        setLoading(true)
        setError('')
        const response = await userAPI.login({ username, password })
        setUserId(response.id)
        setIsAuthenticated(true)
        setUsername(response.username)
      } catch (err) {
        setError(err.message || 'Login failed')
        alert(err.message || 'Invalid username or password')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    if (username && email && password) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address')
        return
      }
      
      try {
        setLoading(true)
        setError('')
        const response = await userAPI.register({ username, email, password })
        setUserId(response.id)
        setIsAuthenticated(true)
        setUsername(response.username)
      } catch (err) {
        setError(err.message || 'Registration failed')
        alert(err.message || 'Registration failed. Username or email may already exist.')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername('')
    setEmail('')
    setPassword('')
    setUserId(null)
    setTasks([])
    setError('')
  }

  const handleAddTask = async (e) => {
    e.preventDefault()
    if (taskTitle.trim() && userId) {
      try {
        setLoading(true)
        setError('')
        const taskData = {
          title: taskTitle,
          description: taskDescription,
          deadline: taskDeadline || null,
          priority: taskPriority.toUpperCase(),
          category: taskCategory || null,
          completed: false
        }
        await taskAPI.create(taskData, userId)
        setTaskTitle('')
        setTaskDescription('')
        setTaskDeadline('')
        setTaskPriority('medium')
        setTaskCategory('')
        await loadTasks()
      } catch (err) {
        setError(err.message || 'Failed to create task')
        alert(err.message || 'Failed to create task')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleEditTask = (task) => {
    setEditingTaskId(task.id)
    setEditTitle(task.title)
    setEditDescription(task.description || '')
    // Format deadline for datetime-local input
    if (task.deadline) {
      const deadlineDate = new Date(task.deadline)
      const formattedDate = deadlineDate.toISOString().slice(0, 16)
      setEditDeadline(formattedDate)
    } else {
      setEditDeadline('')
    }
    setEditPriority(task.priority?.toLowerCase() || 'medium')
    setEditCategory(task.category || '')
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    if (editTitle.trim() && userId && editingTaskId) {
      try {
        setLoading(true)
        setError('')
        const taskData = {
          title: editTitle,
          description: editDescription,
          deadline: editDeadline || null,
          priority: editPriority.toUpperCase(),
          category: editCategory || null
        }
        await taskAPI.update(editingTaskId, taskData, userId)
        setEditingTaskId(null)
        setEditTitle('')
        setEditDescription('')
        setEditDeadline('')
        setEditPriority('medium')
        setEditCategory('')
        await loadTasks()
      } catch (err) {
        setError(err.message || 'Failed to update task')
        alert(err.message || 'Failed to update task')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleCancelEdit = () => {
    setEditingTaskId(null)
    setEditTitle('')
    setEditDescription('')
    setEditDeadline('')
    setEditPriority('medium')
    setEditCategory('')
  }

  const handleToggleComplete = async (taskId) => {
    if (userId) {
      try {
        setLoading(true)
        setError('')
        await taskAPI.toggleComplete(taskId, userId)
        await loadTasks()
      } catch (err) {
        setError(err.message || 'Failed to update task')
        alert(err.message || 'Failed to update task')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleDeleteTask = async (taskId) => {
    if (userId && window.confirm('Are you sure you want to delete this task?')) {
      try {
        setLoading(true)
        setError('')
        await taskAPI.delete(taskId, userId)
        await loadTasks()
      } catch (err) {
        setError(err.message || 'Failed to delete task')
        alert(err.message || 'Failed to delete task')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleClearCompleted = async () => {
    if (userId && window.confirm('Are you sure you want to delete all completed tasks?')) {
      try {
        setLoading(true)
        setError('')
        await taskAPI.deleteCompleted(userId)
        await loadTasks()
      } catch (err) {
        setError(err.message || 'Failed to delete completed tasks')
        alert(err.message || 'Failed to delete completed tasks')
      } finally {
        setLoading(false)
      }
    }
  }

  const isOverdue = (deadline) => {
    if (!deadline) return false
    const task = tasks.find(t => t.deadline === deadline || new Date(t.deadline).getTime() === new Date(deadline).getTime())
    return new Date(deadline) < new Date() && !task?.completed
  }

  const getPriorityColor = (priority) => {
    const p = priority?.toLowerCase()
    switch (p) {
      case 'high': return '#ef4444'
      case 'medium': return '#f59e0b'
      case 'low': return '#10b981'
      default: return '#6b7280'
    }
  }

  const getPriorityLabel = (priority) => {
    if (!priority) return 'Medium'
    return priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase()
  }

  // Filter and search tasks (client-side for search)
  const filteredTasks = tasks.filter(task => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        task.title?.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query) ||
        task.category?.toLowerCase().includes(query)
      )
    }
    return true
  })

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'priority') {
      const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1, high: 3, medium: 2, low: 1 }
      return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
    }
    if (sortBy === 'title') {
      return (a.title || '').localeCompare(b.title || '')
    }
    if (sortBy === 'date') {
      if (a.deadline && b.deadline) {
        return new Date(a.deadline) - new Date(b.deadline)
      }
      if (a.deadline) return -1
      if (b.deadline) return 1
      if (a.createdAt && b.createdAt) {
        return new Date(b.createdAt) - new Date(a.createdAt)
      }
      return 0
    }
    return 0
  })

  // Calculate statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => {
      if (!t.deadline) return false
      return new Date(t.deadline) < new Date() && !t.completed
    }).length,
    highPriority: tasks.filter(t => {
      const p = t.priority?.toLowerCase()
      return (p === 'high') && !t.completed
    }).length
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={isSignUp ? handleSignUp : handleSignIn}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                disabled={loading}
              />
            </div>
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required={isSignUp}
                  disabled={loading}
                />
              </div>
            )}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Please wait...' : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>
          <p className="auth-switch">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button
              type="button"
              className="btn-link"
              onClick={() => {
                setIsSignUp(!isSignUp)
                setEmail('')
                setError('')
              }}
              disabled={loading}
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Management</h1>
        <div className="user-info">
          <span>Welcome, {username}!</span>
          <button onClick={handleLogout} className="btn-secondary" disabled={loading}>
            Logout
          </button>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}
      {loading && <div className="loading-message">Loading...</div>}

      {/* Statistics Dashboard */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card stat-overdue">
          <div className="stat-value">{stats.overdue}</div>
          <div className="stat-label">Overdue</div>
        </div>
        <div className="stat-card stat-high">
          <div className="stat-value">{stats.highPriority}</div>
          <div className="stat-label">High Priority</div>
        </div>
      </div>

      <div className="task-form-container">
        <h2>Add New Task</h2>
        <form onSubmit={handleAddTask} className="task-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="taskTitle">Task Title *</label>
              <input
                type="text"
                id="taskTitle"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Enter task title"
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="taskCategory">Category</label>
              <input
                type="text"
                id="taskCategory"
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
                placeholder="e.g., Work, Personal"
                disabled={loading}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="taskDescription">Description</label>
            <textarea
              id="taskDescription"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              placeholder="Enter task description"
              rows="3"
              disabled={loading}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="taskDeadline">Deadline</label>
              <input
                type="datetime-local"
                id="taskDeadline"
                value={taskDeadline}
                onChange={(e) => setTaskDeadline(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="taskPriority">Priority</label>
              <select
                id="taskPriority"
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
                className="priority-select"
                disabled={loading}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </form>
      </div>

      {/* Filters and Search */}
      <div className="filters-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            disabled={loading}
          />
        </div>
        <div className="filter-controls">
          <div className="filter-group">
            <label>Filter:</label>
            <div className="filter-buttons">
              <button
                type="button"
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
                disabled={loading}
              >
                All
              </button>
              <button
                type="button"
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
                disabled={loading}
              >
                Active
              </button>
              <button
                type="button"
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
                disabled={loading}
              >
                Completed
              </button>
              <button
                type="button"
                className={`filter-btn ${filter === 'overdue' ? 'active' : ''}`}
                onClick={() => setFilter('overdue')}
                disabled={loading}
              >
                Overdue
              </button>
            </div>
          </div>
          <div className="filter-group">
            <label>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
              disabled={loading}
            >
              <option value="date">Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
          {stats.completed > 0 && (
            <button
              type="button"
              onClick={handleClearCompleted}
              className="btn-clear"
              disabled={loading}
            >
              Clear Completed ({stats.completed})
            </button>
          )}
        </div>
      </div>

      <div className="tasks-container">
        <h2>
          Tasks ({sortedTasks.length})
          {filter !== 'all' && <span className="filter-indicator"> - {filter}</span>}
        </h2>
        {loading && sortedTasks.length === 0 ? (
          <p className="no-tasks">Loading tasks...</p>
        ) : sortedTasks.length === 0 ? (
          <p className="no-tasks">
            {searchQuery
              ? `No tasks found matching "${searchQuery}"`
              : filter === 'overdue'
              ? 'No overdue tasks! 🎉'
              : filter === 'completed'
              ? 'No completed tasks yet'
              : 'No tasks yet. Add your first task above!'}
          </p>
        ) : (
          <div className="tasks-list">
            {sortedTasks.map(task => (
              editingTaskId === task.id ? (
                <div key={task.id} className="task-item task-item-editing">
                  <form onSubmit={handleSaveEdit} className="task-edit-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Title *</label>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          required
                          disabled={loading}
                        />
                      </div>
                      <div className="form-group">
                        <label>Category</label>
                        <input
                          type="text"
                          value={editCategory}
                          onChange={(e) => setEditCategory(e.target.value)}
                          disabled={loading}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        rows="2"
                        disabled={loading}
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Deadline</label>
                        <input
                          type="datetime-local"
                          value={editDeadline}
                          onChange={(e) => setEditDeadline(e.target.value)}
                          disabled={loading}
                        />
                      </div>
                      <div className="form-group">
                        <label>Priority</label>
                        <select
                          value={editPriority}
                          onChange={(e) => setEditPriority(e.target.value)}
                          className="priority-select"
                          disabled={loading}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                    </div>
                    <div className="edit-actions">
                      <button type="submit" className="btn-action btn-save" disabled={loading}>
                        {loading ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="btn-action btn-cancel"
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue(task.deadline) && !task.completed ? 'overdue' : ''}`}
                >
                  <div className="task-content">
                    <div className="task-header">
                      <h3 className={task.completed ? 'strikethrough' : ''}>
                        {task.title}
                      </h3>
                      <div className="task-badges">
                        <span
                          className="priority-badge"
                          style={{ backgroundColor: getPriorityColor(task.priority) }}
                        >
                          {getPriorityLabel(task.priority)}
                        </span>
                        {task.category && (
                          <span className="category-badge">{task.category}</span>
                        )}
                        {isOverdue(task.deadline) && !task.completed && (
                          <span className="overdue-badge">Overdue</span>
                        )}
                      </div>
                    </div>
                    {task.description && (
                      <p className={task.completed ? 'strikethrough' : ''}>
                        {task.description}
                      </p>
                    )}
                    {task.deadline && (
                      <p className={`task-deadline ${task.completed ? 'strikethrough' : ''} ${isOverdue(task.deadline) && !task.completed ? 'overdue-text' : ''}`}>
                        <span className="deadline-icon">📅</span>
                        Deadline: {new Date(task.deadline).toLocaleString()}
                        {isOverdue(task.deadline) && !task.completed && (
                          <span className="overdue-indicator"> ⚠️</span>
                        )}
                      </p>
                    )}
                  </div>
                  <div className="task-actions">
                    <button
                      onClick={() => handleEditTask(task)}
                      className="btn-action btn-edit"
                      disabled={loading}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleComplete(task.id)}
                      className={`btn-action ${task.completed ? 'btn-undo' : 'btn-complete'}`}
                      disabled={loading}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="btn-action btn-delete"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
