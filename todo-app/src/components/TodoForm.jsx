import { useState } from 'react'

function TodoForm({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedValue = inputValue.trim()

    // Prevent adding empty tasks
    if (trimmedValue === '') {
      setError('Please enter a task before adding.')
      return
    }

    onAddTask(trimmedValue)
    setInputValue('')
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          className="task-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            if (error) setError('')
          }}
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  )
}

export default TodoForm
