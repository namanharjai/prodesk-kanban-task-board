import { useState } from 'react'
import { PRIORITIES } from '../data/boardConfig'

function TaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanTitle = taskTitle.trim()

    if (!cleanTitle) {
      return
    }

    onAddTask(cleanTitle, priority)
    setTaskTitle('')
    setPriority('medium')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <span className="section-label subtle">Create</span>
        <strong>New task</strong>
      </div>

      <div className="form-field wide">
        <label htmlFor="task-title">Task name</label>
        <input
          id="task-title"
          type="text"
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
          placeholder="Write a clear task title..."
          maxLength="90"
        />
      </div>

      <div className="form-field compact">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          {PRIORITIES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="primary-button">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
