import { Edit, Trash } from "lucide-react";

type Priority = "Urgent" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

type Props = {
  todo: Todo;
  onDelete: () => void;
  isSelectedTodos: boolean;
  onToggleSelectedTodo: (id: number) => void;
};

const TodoItem = ({
  todo,
  onDelete,
  isSelectedTodos,
  onToggleSelectedTodo,
}: Props) => {
  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={isSelectedTodos}
            className="checkbox checkbox-primary checkbox-sm"
            onChange={() => onToggleSelectedTodo(todo.id)}
          />
          <span className="text-md font-bold">{todo.text}</span>
          <span
            className={`badge badge-soft badge-sm ${
              todo.priority === "Urgent"
                ? "badge-error"
                : todo.priority === "Moyenne"
                ? "badge-warning"
                : todo.priority === "Basse"
                ? "badge-success"
                : ""
            }`}
          >
            {todo.priority}
          </span>
        </div>
        <button className="btn btn-soft btn-sm btn-error" onClick={onDelete}>
          <Trash className="w-4 h-4" />
        </button>
        {/* <div className="flex gap-4 items-center">
          <button className="btn btn-soft btn-sm">
            <Edit className="w-4 h-4" />
          </button>
          <button className="btn btn-soft btn-sm btn-error">
            <Trash className="w-4 h-4" />
          </button>
        </div> */}
      </div>
    </li>
  );
};

export default TodoItem;
