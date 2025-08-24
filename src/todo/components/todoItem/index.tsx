import type { Todo } from "@/todo/types";
import { useTodoStore } from "../../store";
import { useState, useRef, useEffect } from "react";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const { editTodo, deleteTodo, toggleTodo } = useTodoStore();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      editTodo(todo.id, editText);
    } else if (!editText.trim()) {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  return (
    <li
      className={`flex items-center gap-3 p-3 border rounded-lg ${
        todo.completed
          ? "bg-gray-50 border-gray-200"
          : "bg-white border-gray-300"
      }`}
      data-testid={`todo-item-${todo.id}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
        data-testid={`todo-checkbox-${todo.id}`}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          className="input flex-1"
          data-testid={`todo-edit-input-${todo.id}`}
        />
      ) : (
        <span
          className={`flex-1 cursor-pointer ${
            todo.completed ? "line-through text-gray-500" : "text-gray-900"
          }`}
          onDoubleClick={handleDoubleClick}
          data-testid={`todo-text-${todo.id}`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setIsEditing(true)}
          className="text-gray-500 hover:text-gray-700"
          data-testid={`todo-edit-button-${todo.id}`}
        >
          ✏️
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700"
          data-testid={`todo-delete-button-${todo.id}`}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
