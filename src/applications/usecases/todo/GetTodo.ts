import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export class GetTodos {
    private _repo: ITodoRepository;
    
    constructor(repo: ITodoRepository) {
        this._repo = repo;
    }
    
    execute() {
        return this._repo.getAll();
    }
}