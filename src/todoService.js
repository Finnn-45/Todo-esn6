export class Task {
  constructor(title) {
    this.id = Date.now() + Math.floor(Math.random() * 1000);
    this.title = title;
    this.completed = false;
  }
  toggle() {
    this.completed = !this.completed;
  }
}

export class ImportantTask extends Task {
  constructor(title, priority = 'normal') {
    super(title);
    this.priority = priority; // tambah properti khusus
  }
}

// contoh object default menggunakan spread
const defaultMeta = { author: 'Budi', version: '1.0' };
export const appMeta = { ...defaultMeta, created: new Date().toISOString() };

// internal "database" simulasi
let _todos = [
  new Task('Contoh: Pelajari React'),
  new ImportantTask('Contoh: Selesaikan latihan', 'high')
];

// Promise-based API (simulasi latency)
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchTodos = async () => {
  await wait(300); // simulasi I/O
  // return copy menggunakan spread untuk mencegah mutasi langsung
  return _todos.map(todo => ({ ...todo }));
};

export const saveTodo = async (todo) => {
  await wait(200);
  _todos = [..._todos, todo]; // spread array
  return { success: true, todo };
};

export const updateTodo = async (id, patch = {}) => {
  await wait(150);
  _todos = _todos.map(t => t.id === id ? { ...t, ...patch } : t);
  return { success: true };
};

export const removeTodo = async (id) => {
  await wait(150);
  _todos = _todos.filter(t => t.id !== id);
  return { success: true };
};
