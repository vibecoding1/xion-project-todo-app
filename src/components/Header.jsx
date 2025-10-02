function Header() {
  return (
    <header className="text-center mb-12">
      <div className="inline-block">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
          Todo App
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
      </div>
      <p className="text-textSecondary text-lg mt-4 max-w-md mx-auto">
        Stay organized and productive with this beautiful todo application
      </p>
    </header>
  )
}

export default Header