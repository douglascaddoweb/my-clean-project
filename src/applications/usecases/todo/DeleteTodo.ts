import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export class DeleteTodo {
    private _repo: ITodoRepository;
    
    constructor(repo: ITodoRepository) {
        this._repo = repo;
    }
    
    execute(id: number) {
        return this._repo.delete(id);
    }
}