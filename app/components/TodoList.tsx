"use client";

interface TodoListProps {
  todos: string[];
  onDelete: (index: number) => void;
}

export default function TodoList({ todos, onDelete }: TodoListProps) {
  return (
    <ul className="mt-5 space-y-3">
      {todos.map((todo, index) => (
        <li
          key={index}
          className="flex justify-between items-center border p-3 rounded"
        >
          <span>{todo}</span>

          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={() => onDelete(index)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
