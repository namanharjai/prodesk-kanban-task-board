import { COLUMNS } from '../data/boardConfig'

export const createTaskId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `task-${crypto.randomUUID()}`
  }

  return `task-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const findColumnId = (board, itemId) => {
  if (board[itemId]) {
    return itemId
  }

  return COLUMNS.find((column) => board[column.id].some((task) => task.id === itemId))?.id ?? null
}

export const findTaskById = (board, taskId) => {
  for (const column of COLUMNS) {
    const task = board[column.id].find((item) => item.id === taskId)

    if (task) {
      return task
    }
  }

  return null
}
