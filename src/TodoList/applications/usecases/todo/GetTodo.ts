import type { Todo } from "../../../domain/entities/Todo";
import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export async function getTodos(repo: ITodoRepository): Promise<Todo[]> {
    return repo.getAll();
}