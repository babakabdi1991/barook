import { useTodoStore } from "../../store";
import translation from "@/todo/translation";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import { TodoFormData } from "./types";
import { schema } from "./validation";

export default function TodoForm() {
  const { addTodo } = useTodoStore();

  const {
    register,
    reset,
    formState: { isValid },
    handleSubmit,
  } = useForm<TodoFormData>({
    resolver: yupResolver(schema) as any,
  });

  const submit = (data: TodoFormData) => {
    addTodo(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex gap-2">
      <input
        type="text"
        {...register("title")}
        placeholder="What needs to be done?"
        className="input flex-1"
        data-testid="todo-input"
      />
      <button
        type="submit"
        disabled={!isValid}
        className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="add-todo-button"
      >
        {translation.add}
      </button>
    </form>
  );
}
