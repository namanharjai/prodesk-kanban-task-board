import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

function BoardColumn({ column, tasks, columnIndex, columnOrder, onDelete, onMove, onUpdateTitle }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  })

  const previousColumnId = columnOrder[columnIndex - 1] ?? null
  const nextColumnId = columnOrder[columnIndex + 1] ?? null

  return (
    <section ref={setNodeRef} className={`board-column ${isOver ? 'is-over' : ''}`}>
      <div className="column-header">
        <div className="column-title-row">
          <span className={`status-dot ${column.id}`} aria-hidden="true" />
          <div>
            <h2>{column.title}</h2>
            <p>{column.description}</p>
          </div>
        </div>
        <span className="task-count" aria-label={`${tasks.length} tasks`}>
          {tasks.length}
        </span>
      </div>

      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="task-stack">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                columnId={column.id}
                previousColumnId={previousColumnId}
                nextColumnId={nextColumnId}
                onDelete={onDelete}
                onMove={onMove}
                onUpdateTitle={onUpdateTitle}
              />
            ))
          ) : (
            <div className="empty-state">
              <strong>Ready for work.</strong>
              <span>Drop a card here or move one from another column.</span>
            </div>
          )}
        </div>
      </SortableContext>
    </section>
  )
}

export default BoardColumn
