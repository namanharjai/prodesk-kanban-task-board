function BoardHeader({ totalTasks, completedTasks, searchTerm, onSearchChange, onClearBoard }) {
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)
  const activeTasks = totalTasks - completedTasks

  return (
    <header className="board-header">
      <div className="brand-row">
        <div className="brand-cluster">
          <div className="brand-mark" aria-hidden="true">
            K
          </div>
          <div>
            <span className="section-label">Workflow OS</span>
            <h1 id="app-title">Kanban Board</h1>
          </div>
        </div>

        <section className="summary-pills" aria-label="Board summary">
          <article className="summary-pill">
            <span>Total</span>
            <strong>{totalTasks}</strong>
          </article>
          <article className="summary-pill">
            <span>Active</span>
            <strong>{activeTasks}</strong>
          </article>
          <article className="summary-pill accent">
            <span>Done</span>
            <strong>{completionRate}%</strong>
          </article>
        </section>
      </div>

      <div className="headline-row">
        <div className="headline-copy">
          <p>Prioritize work, move tasks smoothly, and keep delivery visible in one focused board.</p>
        </div>

        <section className="toolbar" aria-label="Board controls">
          <label className="search-box">
            <span>Search</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Find a task..."
            />
          </label>
          <button className="ghost-button danger" type="button" onClick={onClearBoard}>
            Reset
          </button>
        </section>
      </div>
    </header>
  )
}

export default BoardHeader
