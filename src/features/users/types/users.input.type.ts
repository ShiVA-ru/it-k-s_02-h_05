import type { UserView } from "./users.view.type";

export type UserInput = Omit<UserView, "id" | "createdAt"> & {
  password: string;
};
