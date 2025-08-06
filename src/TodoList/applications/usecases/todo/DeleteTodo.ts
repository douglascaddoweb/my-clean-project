import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export async function todoDelete(repo: ITodoRepository, id: number) : Promise<void> {
    return repo.delete(id);
}