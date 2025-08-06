import type { Todo } from "../../../domain/entities/Todo";
import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export async function todoAdd(repo: ITodoRepository, title: string): Promise<Todo> {
    return repo.add(title);
}