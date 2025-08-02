import type { ITodoRepository } from "../../../domain/repositories/ITodoRepository";

export class AddTodo {
    private _repo: ITodoRepository;
    
    constructor(repo: ITodoRepository) {
        this._repo = repo;
    }
    
    execute(title: string) {
        return this._repo.add(title);
    }
}