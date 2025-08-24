import { useTodoStore } from "@/todo/store";

export default function TodoStats() {
  const { todos, getActiveTodos, getCompletedTodos, clearCompleted } =
    useTodoStore();
  const total = todos.length;
  const active = getActiveTodos().length;
  const completed = getCompletedTodos().length;

  if (total === 0) return null;

  return (
    <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
      <div className="text-sm text-gray-600" data-testid="todo-stats">
        {active} item{active !== 1 ? "s" : ""} left
      </div>

      {completed > 0 && (
        <button
          onClick={clearCompleted}
          className="text-sm text-gray-500 hover:text-gray-700"
          data-testid="clear-completed-button"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
