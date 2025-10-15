import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleChangeText = (e) => {
    setText(e.target.value);
    setError(false);
  };

  const addTodo = () => {
    if (text.trim() === "") {
      setError(true);
      return;
    }

    if (editingId) {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editingId ? { ...todo, title: text } : todo
        )
      );
      setEditingId(null);
      setText("");
      return;
    }

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), title: text, isDone: false },
    ]);
    setText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleDone = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const editTodo = (id) => {
    const task = todos.find((todo) => todo.id === id);
    setText(task.title);
    setEditingId(id);
  };

  return (
    <div className="container">
      <h2>TO DO LIST</h2>
      <div className="input-section">
        <input
          value={text}
          onChange={handleChangeText}
          placeholder={error ? "⚠️ Դատարկ է" : "Գրեք, թե ինչ պետք է անեք..."}
          className={error ? "input-error" : ""}
        />
        <button onClick={addTodo}>
          {editingId ? "Պահպանել" : "Ավելացնել"}
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.isDone ? "done" : ""}>
            <div className="todo-item">
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => toggleDone(todo.id)}
              />
              <span>{todo.title}</span>
            </div>
            <div className="buttons">
              <button className="edit-btn" onClick={() => editTodo(todo.id)}>
                ✏️
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
