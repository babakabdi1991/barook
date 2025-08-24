import { useState } from "react";
import { useTodoStore } from "../store";
import { Filters } from "../types";
import { FILTERS } from "../constants";

export function useFilter() {
  const [filter, setFilter] = useState<Filters>(FILTERS.ALL);

  const { todos, getActiveTodos, getCompletedTodos } = useTodoStore();

  const filteredTodos = () => {
    switch (filter) {
      case FILTERS.ACTIVE:
        return getActiveTodos();
      case FILTERS.COMPLETED:
        return getCompletedTodos();
      default:
        return todos;
    }
  };

  return { filter, setFilter, filteredTodos };
}
