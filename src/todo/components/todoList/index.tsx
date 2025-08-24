import type { Todo } from "@/todo/types";
import TodoItem from "../todoItem";

interface TodoListProps {
  todos: Todo[];
}
export default function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div
        className="text-center py-8 text-gray-500"
        data-testid="empty-todo-list"
      >
        No todos found
      </div>
    );
  }

  return (
    <ul className="space-y-2" data-testid="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
