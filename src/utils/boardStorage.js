import { COLUMNS, STARTER_BOARD, STORAGE_KEY } from '../data/boardConfig'

const isValidTask = (task) => {
  return (
    task &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.priority === 'string'
  )
}

const hasValidBoardShape = (board) => {
  return COLUMNS.every((column) => Array.isArray(board?.[column.id]))
}

export const loadBoardFromStorage = () => {
  try {
    const storedBoard = localStorage.getItem(STORAGE_KEY)

    if (!storedBoard) {
      return STARTER_BOARD
    }

    const parsedBoard = JSON.parse(storedBoard)

    if (!hasValidBoardShape(parsedBoard)) {
      return STARTER_BOARD
    }

    return COLUMNS.reduce((safeBoard, column) => {
      safeBoard[column.id] = parsedBoard[column.id].filter(isValidTask)
      return safeBoard
    }, {})
  } catch (error) {
    console.error('Unable to load board from localStorage:', error)
    return STARTER_BOARD
  }
}

export const saveBoardToStorage = (board) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
  } catch (error) {
    console.error('Unable to save board to localStorage:', error)
  }
}
