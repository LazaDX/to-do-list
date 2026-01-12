import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgent" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];

  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() == "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];

    setTodos(newTodos);
    setInput("");
    setPriority("Moyenne");

    console.log(newTodos);
  };

  let filterTodos: Todo[] = [];

  if (filter === "Tous") {
    filterTodos = todos;
  } else {
    filterTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter((t) => t.priority === "Urgent").length;
  const moyenneCount = todos.filter((t) => t.priority === "Moyenne").length;
  const basseCount = todos.filter((t) => t.priority === "Basse").length;
  const todoCount = todos.length;

  const deleteTodo = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  const toggleSelectedTodo = (id: number) => {
    const newSelectedTodo = new Set(selectedTodos);
    if (newSelectedTodo.has(id)) {
      newSelectedTodo.delete(id);
    } else {
      newSelectedTodo.add(id);
    }
    setSelectedTodos(newSelectedTodo);
  };

  const finishTodo = () => {
    const newTodos = todos.filter((todo) => {
      if (selectedTodos.has(todo.id)) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(newTodos);
    setSelectedTodos(new Set());
  };

  return (
    <>
      <div className="flex justify-center">
        <div className="w-2/3 flex flex-col gap-4 my-15 p-5 bg-base-300 rounded-2xl">
          <div className="flex gap-4">
            <input
              type="text"
              className="input w-full"
              placeholder="Ajouter des tâches..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <select
              className="select w-full"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              <option value="Urgent">Urgent</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
            </select>
            <button className="btn btn-primary" onClick={addTodo}>
              Ajouter
            </button>
          </div>
          <div className="space-y-2 flex-1 h-fit">
            <div className="flex justify-between">
              <div className="flex flex-wrap gap-4">
                <button
                  className={`btn btn-soft ${
                    filter === "Tous" ? "btn btn-primary" : ""
                  }`}
                  onClick={() => setFilter("Tous")}
                >
                  Tous ({todoCount})
                </button>
                <button
                  className={`btn btn-soft ${
                    filter === "Urgent" ? "btn btn-primary" : ""
                  }`}
                  onClick={() => setFilter("Urgent")}
                >
                  Urgent ({urgentCount})
                </button>
                <button
                  className={`btn btn-soft ${
                    filter === "Moyenne" ? "btn btn-primary" : ""
                  }`}
                  onClick={() => setFilter("Moyenne")}
                >
                  Moyenne ({moyenneCount})
                </button>
                <button
                  className={`btn btn-soft ${
                    filter === "Basse" ? "btn btn-primary" : ""
                  }`}
                  onClick={() => setFilter("Basse")}
                >
                  Basse ({basseCount})
                </button>
              </div>
              <button
                onClick={finishTodo}
                className="btn btn-primary"
                disabled={selectedTodos.size == 0}
              >
                Finir la sélection ({selectedTodos.size})
              </button>
            </div>
            {filterTodos.length > 0 ? (
              <ul className="divide-y divide-primary/20">
                {filterTodos.map((todo) => (
                  <li key={todo.id}>
                    <TodoItem
                      isSelectedTodos={selectedTodos.has(todo.id)}
                      onToggleSelectedTodo={toggleSelectedTodo}
                      onDelete={() => deleteTodo(todo.id)}
                      todo={todo}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex justify-center items-center flex-col p-5">
                <div>
                  <Construction
                    strokeWidth={1}
                    className="w-40 h-40 text-primary"
                  />
                </div>
                <p className="text-sm">
                  Il n'y a aucune tâche ({filter.toLocaleLowerCase()}) pour le
                  moment !
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
