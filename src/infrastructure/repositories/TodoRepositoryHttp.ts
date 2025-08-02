import type { Todo } from "../../domain/entities/Todo";
import type { ITodoRepository } from "../../domain/repositories/ITodoRepository";


export class TodoRepositoryHttp implements ITodoRepository {
    _todos: Todo[] = []

  async getAll(): Promise<Todo[]> {
    // const res = await fetch("/api/todos");
    // return res.json();
    return new Promise(resolve => {

      setTimeout(() => {
        resolve(this._todos)
      }, 1000)
    })
  }

  async add(title: string): Promise<Todo> {
    // const res = await fetch("/api/todos", {
    //   method: "POST",
    //   body: JSON.stringify({ title }),
    //   headers: { "Content-Type": "application/json" },
    // });
    // return res.json();

    return new Promise(resolve => {
      
      setTimeout(() => {

        const t = this._todos
        console.log('ADD', t)
        const id = this._todos.length + 1
        console.log('id', id)
        const todo = { id, title: title, completed: false } as Todo
        
        this._todos.push(todo)
        resolve(todo)
      }, 1000)
    })


  }

  async delete(id: number): Promise<void> {
    // await fetch(`/api/todos/${id}`, { method: "DELETE" });

    return new Promise(resolve => {
      setTimeout(() => {
        const result = this._todos.filter(todo => todo.id !== id)
        this._todos = result
        console.log({result})
        resolve()
      }, 1000)
    })
  }
}