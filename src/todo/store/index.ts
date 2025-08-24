import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Todo, TodoStore } from "../types";

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],

      addTodo: (text: string) => {
        const newTodo: Todo = {
          id: Date.now().toString(),
          text: text.trim(),
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          todos: [...state.todos, newTodo],
        }));
      },

      editTodo: (id: string, text: string) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, text: text.trim(), updatedAt: new Date() }
              : todo
          ),
        }));
      },

      deleteTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      toggleTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
              : todo
          ),
        }));
      },

      clearCompleted: () => {
        set((state) => ({
          todos: state.todos.filter((todo) => !todo.completed),
        }));
      },

      getCompletedTodos: () => {
        return get().todos.filter((todo) => todo.completed);
      },

      getActiveTodos: () => {
        return get().todos.filter((todo) => !todo.completed);
      },
    }),
    {
      name: "todo-storage",
    }
  )
);
