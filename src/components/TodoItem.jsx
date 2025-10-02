import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit, index }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText)
      setIsEditing(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div 
      className={`
        glass-effect rounded-xl p-4 transition-all duration-300 animate-slide-up
        ${todo.completed ? 'opacity-60' : 'opacity-100'}
        hover:shadow-lg border border-border/50
      `}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggle(todo.id)}
          className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
            ${todo.completed 
              ? 'bg-success border-success text-white' 
              : 'border-textSecondary hover:border-primary'
            }
          `}
        >
          {todo.completed && (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={handleKeyPress}
              className="w-full bg-transparent border-b border-primary focus:outline-none text-text"
              autoFocus
            />
          ) : (
            <span 
              className={`
                block text-lg transition-all duration-200 cursor-pointer
                ${todo.completed 
                  ? 'line-through text-textSecondary' 
                  : 'text-text hover:text-primary'
                }
              `}
              onDoubleClick={() => setIsEditing(true)}
            >
              {todo.text}
            </span>
          )}
          
          <div className="text-xs text-textSecondary mt-1">
            {new Date(todo.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>

        <div className="flex gap-2">
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-textSecondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors duration-200"
              title="Edit todo"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
          
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-textSecondary hover:text-error hover:bg-error/10 rounded-lg transition-colors duration-200"
            title="Delete todo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default TodoItem