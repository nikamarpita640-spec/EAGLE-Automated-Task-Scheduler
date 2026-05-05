export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const INITIAL_TASKS = {
  Mon: [
    { id: 'm1', name: 'Morning workout', done: false, category: 'Exercise' },
    { id: 'm2', name: 'Team standup', done: false, category: 'Work' },
  ],
  Tue: [
    { id: 't1', name: 'Study React', done: false, category: 'Study' },
  ],
  Wed: [
    { id: 'w1', name: 'Client meeting', done: false, category: 'Work' },
  ],
  Thu: [
    { id: 'th1', name: 'Code review', done: false, category: 'Work' },
  ],
  Fri: [
    { id: 'f1', name: 'Catch up with friends', done: false, category: 'Social' },
  ],
  Sat: [
    { id: 's1', name: 'Meal prep', done: false, category: 'Personal' },
  ],
  Sun: [],
}

export const REMINDERS = [
  { id: 1, text: 'Complete project presentation', time: '2:00 PM', type: 'task' },
  { id: 2, text: 'Team meeting preparation', time: '4:30 PM', type: 'task' },
  { id: 3, text: 'Keep pushing forward! 💪', type: 'motivation' },
  { id: 4, text: 'You are doing amazing today!', type: 'motivation' },
  { id: 5, text: 'Review study notes', time: '7:00 PM', type: 'task' },
]

export const TIME_INVESTMENT_DATA = [
  { name: 'Work',     value: 35, color: '#f97316' },
  { name: 'Study',    value: 25, color: '#fb923c' },
  { name: 'Exercise', value: 15, color: '#86efac' },
  { name: 'Personal', value: 15, color: '#fde68a' },
  { name: 'Social',   value: 10, color: '#fca5a5' },
]

export const THEMES = {
  'Warm Sunset': {
    primary:   '#f97316',
    secondary: '#fb923c',
    accent:    '#fbbf24',
    bg:        '#fdf6f0',
  },
  'Cool Mint': {
    primary:   '#10b981',
    secondary: '#34d399',
    accent:    '#6ee7b7',
    bg:        '#f0fdf9',
  },
  'Soft Lavender': {
    primary:   '#8b5cf6',
    secondary: '#a78bfa',
    accent:    '#c4b5fd',
    bg:        '#faf5ff',
  },
}

export const FONTS = ['Inter', 'Poppins', 'DM Sans']

export const THEME_SWATCHES = {
  'Warm Sunset':   ['#f97316', '#fb923c', '#fbbf24', '#fca5a5'],
  'Cool Mint':     ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0'],
  'Soft Lavender': ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'],
}
