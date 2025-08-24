import Header from "./components/header";
import TodoForm from "./components/todoForm";
import Filters from "./components/filters";
import TodoList from "./components/todoList";
import TodoStats from "./components/todoStats";
import { useFilter } from "./hooks/useFilter";

export default function Todo() {
  const { filter, setFilter, filteredTodos } = useFilter();

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <Header />
        <TodoForm />

        <div className="mt-6">
          <Filters filter={filter} setFilter={setFilter} />
          <TodoList todos={filteredTodos()} />
          <TodoStats />
        </div>
      </div>
    </div>
  );
}
