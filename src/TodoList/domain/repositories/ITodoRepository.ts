import type { Todo } from "../entities/Todo";

export interface ITodoRepository {
  getAll(): Promise<Todo[]>;
  add(title: string): Promise<Todo>;
  delete(id: number): Promise<void>;
}