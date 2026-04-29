import { useEffect, useState } from 'react'
import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'
import { PRIORITIES } from '../data/boardConfig'

function TaskCard({ task, columnId, previousColumnId, nextColumnId, onDelete, onMove, onUpdateTitle }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'task',
      task,
    },
  })

  useEffect(() => {
    setDraftTitle(task.title)
  }, [task.title])

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const priorityLabel = PRIORITIES.find((item) => item.value === task.priority)?.label ?? 'Medium'

  const saveTitle = () => {
    const cleanTitle = draftTitle.trim()

    if (!cleanTitle) {
      setDraftTitle(task.title)
      setIsEditing(false)
      return
    }

    onUpdateTitle(task.id, columnId, cleanTitle)
    setIsEditing(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      saveTitle()
    }

    if (event.key === 'Escape') {
      setDraftTitle(task.title)
      setIsEditing(false)
    }
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`task-card priority-${task.priority} ${isDragging ? 'is-dragging' : ''}`}
    >
      <div className="card-topline">
        <button
          className="drag-handle"
          type="button"
          aria-label={`Drag ${task.title}`}
          {...attributes}
          {...listeners}
        >
          ⋮⋮
        </button>
        <span className={`priority-badge ${task.priority}`}>{priorityLabel}</span>
        <button
          className="icon-button"
          type="button"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task.id, columnId)}
        >
          ×
        </button>
      </div>

      {isEditing ? (
        <input
          className="edit-input"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          onBlur={saveTitle}
          onKeyDown={handleKeyDown}
          maxLength="90"
          autoFocus
        />
      ) : (
        <button className="task-title" type="button" onClick={() => setIsEditing(true)}>
          {task.title}
        </button>
      )}

      <div className="card-actions" aria-label="Move task controls">
        <button
          className="ghost-button small"
          type="button"
          disabled={!previousColumnId}
          onClick={() => onMove(task.id, columnId, previousColumnId)}
        >
          ← Move Back
        </button>
        <button
          className="ghost-button small"
          type="button"
          disabled={!nextColumnId}
          onClick={() => onMove(task.id, columnId, nextColumnId)}
        >
          Move Next →
        </button>
      </div>
    </article>
  )
}

export default TaskCard
