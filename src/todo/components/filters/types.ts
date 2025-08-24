import { Dispatch, SetStateAction } from "react";
import type { Filters } from "../../types";

export type FiltersProps = {
  filter: Filters;
  setFilter: Dispatch<SetStateAction<Filters>>;
};
