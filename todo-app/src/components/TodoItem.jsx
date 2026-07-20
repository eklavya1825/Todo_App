import { useState } from 'react'

function TodoItem({ task, onDeleteTask, onToggleTask, onEditTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.text)

  const handleEditSave = () => {
    const trimmedValue = editValue.trim()

    // Don't save an empty task, just cancel editing
    if (trimmedValue === '') {
      setIsEditing(false)
      setEditValue(task.text)
      return
    }

    onEditTask(task.id, trimmedValue)
    setIsEditing(false)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleEditSave()}
          autoFocus
        />
      ) : (
        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <button className="save-btn" onClick={handleEditSave}>
            Save
          </button>
        ) : (
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
        <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
