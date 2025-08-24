import * as yup from "yup";
import { TodoFormData } from "./types";

export const schema = yup.object({
  title: yup.string().required("require title"),
}) as yup.ObjectSchema<TodoFormData>;
