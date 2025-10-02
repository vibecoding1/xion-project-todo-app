const TodoStats = ({ todos }) => {
  const totalTodos = todos.length
  const completedTodos = todos.filter(todo => todo.completed).length
  const activeTodos = totalTodos - completedTodos

  if (totalTodos === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500 text-lg mb-2">✨</div>
        <p className="text-gray-400">No tasks yet. Add your first todo to get started!</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-purple-400">{totalTodos}</div>
          <div className="text-sm text-gray-400">Total</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-blue-400">{activeTodos}</div>
          <div className="text-sm text-gray-400">Active</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-green-400">{completedTodos}</div>
          <div className="text-sm text-gray-400">Done</div>
        </div>
      </div>
    </div>
  )
}

export default TodoStats