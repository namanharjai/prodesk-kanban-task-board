import { useEffect, useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import BoardColumn from './components/BoardColumn'
import BoardHeader from './components/BoardHeader'
import TaskDragPreview from './components/TaskDragPreview'
import TaskForm from './components/TaskForm'
import { COLUMNS, EMPTY_BOARD } from './data/boardConfig'
import { createTaskId, findColumnId, findTaskById } from './utils/boardHelpers'
import { loadBoardFromStorage, saveBoardToStorage } from './utils/boardStorage'

function App() {
  const [tasksByColumn, setTasksByColumn] = useState(loadBoardFromStorage)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  useEffect(() => {
    saveBoardToStorage(tasksByColumn)
  }, [tasksByColumn])

  const columnOrder = useMemo(() => COLUMNS.map((column) => column.id), [])

  const visibleTasksByColumn = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return tasksByColumn
    }

    return COLUMNS.reduce((filteredBoard, column) => {
      filteredBoard[column.id] = tasksByColumn[column.id].filter((task) =>
        task.title.toLowerCase().includes(query),
      )
      return filteredBoard
    }, {})
  }, [searchTerm, tasksByColumn])

  const totalTasks = useMemo(() => {
    return COLUMNS.reduce((count, column) => count + tasksByColumn[column.id].length, 0)
  }, [tasksByColumn])

  const completedTasks = tasksByColumn.done.length

  const handleAddTask = (title, priority) => {
    const newTask = {
      id: createTaskId(),
      title,
      priority,
      createdAt: new Date().toISOString(),
    }

    setTasksByColumn((currentBoard) => ({
      ...currentBoard,
      todo: [newTask, ...currentBoard.todo],
    }))
  }

  const handleDeleteTask = (taskId, columnId) => {
    setTasksByColumn((currentBoard) => ({
      ...currentBoard,
      [columnId]: currentBoard[columnId].filter((task) => task.id !== taskId),
    }))
  }

  const handleMoveTask = (taskId, sourceColumnId, targetColumnId) => {
    if (!targetColumnId || sourceColumnId === targetColumnId) {
      return
    }

    setTasksByColumn((currentBoard) => {
      const taskToMove = currentBoard[sourceColumnId].find((task) => task.id === taskId)

      if (!taskToMove) {
        return currentBoard
      }

      return {
        ...currentBoard,
        [sourceColumnId]: currentBoard[sourceColumnId].filter((task) => task.id !== taskId),
        [targetColumnId]: [taskToMove, ...currentBoard[targetColumnId]],
      }
    })
  }

  const handleUpdateTitle = (taskId, columnId, newTitle) => {
    setTasksByColumn((currentBoard) => ({
      ...currentBoard,
      [columnId]: currentBoard[columnId].map((task) =>
        task.id === taskId ? { ...task, title: newTitle } : task,
      ),
    }))
  }

  const handleDragStart = ({ active }) => {
    setActiveTask(findTaskById(tasksByColumn, active.id))
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null)

    if (!over) {
      return
    }

    setTasksByColumn((currentBoard) => {
      const activeColumnId = findColumnId(currentBoard, active.id)
      const overColumnId = findColumnId(currentBoard, over.id)

      if (!activeColumnId || !overColumnId) {
        return currentBoard
      }

      if (activeColumnId === overColumnId) {
        const oldIndex = currentBoard[activeColumnId].findIndex((task) => task.id === active.id)
        const newIndex = currentBoard[overColumnId].findIndex((task) => task.id === over.id)

        if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
          return currentBoard
        }

        return {
          ...currentBoard,
          [activeColumnId]: arrayMove(currentBoard[activeColumnId], oldIndex, newIndex),
        }
      }

      const activeTaskItem = currentBoard[activeColumnId].find((task) => task.id === active.id)

      if (!activeTaskItem) {
        return currentBoard
      }

      const sourceItems = currentBoard[activeColumnId].filter((task) => task.id !== active.id)
      const destinationItems = currentBoard[overColumnId]
      const overIndex = destinationItems.findIndex((task) => task.id === over.id)
      const insertAt = overIndex >= 0 ? overIndex : destinationItems.length

      return {
        ...currentBoard,
        [activeColumnId]: sourceItems,
        [overColumnId]: [
          ...destinationItems.slice(0, insertAt),
          activeTaskItem,
          ...destinationItems.slice(insertAt),
        ],
      }
    })
  }

  const handleDragCancel = () => {
    setActiveTask(null)
  }

  const handleClearBoard = () => {
    const shouldClear = window.confirm('This will remove all tasks from the board. Continue?')

    if (shouldClear) {
      setTasksByColumn(EMPTY_BOARD)
      setSearchTerm('')
    }
  }

  return (
    <main className="app-shell">
      <BoardHeader
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClearBoard={handleClearBoard}
      />

      <TaskForm onAddTask={handleAddTask} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <section className="board-grid" aria-label="Kanban board columns">
          {COLUMNS.map((column, index) => (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={visibleTasksByColumn[column.id]}
              columnIndex={index}
              columnOrder={columnOrder}
              onDelete={handleDeleteTask}
              onMove={handleMoveTask}
              onUpdateTitle={handleUpdateTitle}
            />
          ))}
        </section>

        <DragOverlay>
          <TaskDragPreview task={activeTask} />
        </DragOverlay>
      </DndContext>
    </main>
  )
}

export default App
