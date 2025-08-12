import React, { useEffect, useState } from 'react';
import { Task, ImportantTask, fetchTodos, saveTodo, updateTodo, removeTodo, appMeta } from './todoService';
import './app.css';

export default function App() {
  // let/const + destructuring pada hook
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // arrow function untuk mengambil data, menggunakan async/await
  const loadTodos = async () => {
    setLoading(true);
    try {
      const data = await fetchTodos(); // Promise -> await
      setTodos(data);
      console.log(`App meta: ${appMeta.author} - ${appMeta.version}`); // template literal
    } catch (err) {
      console.error('Gagal load todos', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // arrow function + template literal
  const handleAdd = async () => {
    const title = input.trim();
    if (!title) return;

    // contoh memilih class berdasar tanda '!'
    const todoObj = title.startsWith('!')
      ? new ImportantTask(title.replace(/^!+/, '').trim(), 'high')
      : new Task(title);

    setInput('');
    setLoading(true);
    const res = await saveTodo(todoObj);
    if (res.success) {
      // spread untuk gabung array
      setTodos(prev => [...prev, { ...res.todo }]);
    }
    setLoading(false);
  };

  const handleToggle = async (id) => {
    // cari dulu (destructuring contoh)
    const target = todos.find(t => t.id === id);
    if (!target) return;

    await updateTodo(id, { completed: !target.completed });
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleRemove = async (id) => {
    await removeTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  // Destructuring contoh di param
  const TodoItemView = ({ todo }) => {
    const { id, title, completed, priority } = todo; // destructuring object
    return (
      <li className={`todo-item ${completed ? 'done' : ''}`} key={id}>
        <div>
          <strong>{title}</strong>
          <div className="meta">{`ID: ${id} ${priority ? '- Priority: ' + priority : ''}`}</div>
        </div>
        <div className="actions">
          <button onClick={() => handleToggle(id)}>{completed ? 'Undo' : 'Done'}</button>
          <button onClick={() => handleRemove(id)}>Delete</button>
        </div>
      </li>
    );
  };

  return (
    <div className="app">
      <header>
        <h1>📋 React To-Do list</h1>
        <p className="subtitle">Simple To-Do </p>
      </header>

      <section className="input-row">
        <input
          placeholder="Tulis tugas (awali '!' untuk important)"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd} disabled={loading}>Tambah</button>
      </section>

      <section className="list">
        {loading && <p>Loading...</p>}
        {!loading && todos.length === 0 && <p>Belum ada tugas.</p>}
        <ul>
          {todos.map(todo => (
            <TodoItemView todo={todo} key={todo.id} />
          ))}
        </ul>
      </section>

      <footer>
        <p className="subtitle">@Apin punya </p>
      </footer>
    </div>
  );
}
