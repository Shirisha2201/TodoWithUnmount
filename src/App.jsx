import { useState } from "react";
import TodoList from "./TodoList";
import "./App.css";

function App() {
  const [showTodos, setShowTodos] = useState(true);

  return (
    <div className="container">
      <button onClick={() => setShowTodos(false)}>
        Unmount Todos
      </button>

      {showTodos && <TodoList />}
    </div>
  );
}

export default App;
