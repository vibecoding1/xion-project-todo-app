function Stats({ active, completed, total }) {
  return (
    <div className="flex gap-6 text-sm">
      <div className="text-center">
        <div className="text-2xl font-bold text-primary">{total}</div>
        <div className="text-textSecondary">Total</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-secondary">{active}</div>
        <div className="text-textSecondary">Active</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-success">{completed}</div>
        <div className="text-textSecondary">Done</div>
      </div>
    </div>
  )
}

export default Stats