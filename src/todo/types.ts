import { FILTERS } from "./constants";

export type Filters = (typeof FILTERS)[keyof typeof FILTERS];

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoStore {
  todos: Todo[];
  addTodo: (text: string) => void;
  editTodo: (id: string, text: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  getCompletedTodos: () => Todo[];
  getActiveTodos: () => Todo[];
}
