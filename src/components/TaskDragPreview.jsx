import { PRIORITIES } from '../data/boardConfig'

function TaskDragPreview({ task }) {
  if (!task) {
    return null
  }

  const priorityLabel = PRIORITIES.find((item) => item.value === task.priority)?.label ?? 'Medium'

  return (
    <article className={`task-card drag-preview priority-${task.priority}`}>
      <div className="card-topline">
        <span className="drag-handle static">⋮⋮</span>
        <span className={`priority-badge ${task.priority}`}>{priorityLabel}</span>
        <span className="icon-button static">×</span>
      </div>
      <span className="task-title static-title">{task.title}</span>
    </article>
  )
}

export default TaskDragPreview
