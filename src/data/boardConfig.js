export const STORAGE_KEY = 'premium-kanban-board-v1'

export const COLUMNS = [
  {
    id: 'todo',
    title: 'Backlog',
    description: 'Ideas and planned work.',
  },
  {
    id: 'inProgress',
    title: 'In Progress',
    description: 'Tasks currently being built.',
  },
  {
    id: 'done',
    title: 'Shipped',
    description: 'Completed and ready to present.',
  },
]

export const PRIORITIES = [
  { value: 'high', label: 'High', shortLabel: 'H' },
  { value: 'medium', label: 'Medium', shortLabel: 'M' },
  { value: 'low', label: 'Low', shortLabel: 'L' },
]

export const EMPTY_BOARD = {
  todo: [],
  inProgress: [],
  done: [],
}

export const STARTER_BOARD = {
  todo: [
    {
      id: 'task-product-polish',
      title: 'Finalize the product-style dashboard interface',
      priority: 'high',
      createdAt: '2026-04-29T03:30:00.000Z',
    },
    {
      id: 'task-component-review',
      title: 'Review component structure and props flow',
      priority: 'medium',
      createdAt: '2026-04-29T03:35:00.000Z',
    },
  ],
  inProgress: [
    {
      id: 'task-drag-workflow',
      title: 'Test drag-and-drop movement across all columns',
      priority: 'high',
      createdAt: '2026-04-29T03:40:00.000Z',
    },
    {
      id: 'task-demo-recording',
      title: 'Prepare a short demo explaining state updates',
      priority: 'medium',
      createdAt: '2026-04-29T03:45:00.000Z',
    },
  ],
  done: [
    {
      id: 'task-storage',
      title: 'Persist board data with localStorage',
      priority: 'low',
      createdAt: '2026-04-29T03:50:00.000Z',
    },
  ],
}
