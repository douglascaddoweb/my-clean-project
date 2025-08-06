import type { Todo } from "../../domain/entities/Todo";
import type { ITodoRepository } from "../../domain/repositories/ITodoRepository";


export const todoHttpRepository: ITodoRepository = {

  async getAll(): Promise<Todo[]> {
    // const res = await fetch("/api/todos");
    // return res.json();
    return new Promise(resolve => {
      const todos = localStorage.getItem('todos')
      

      setTimeout(() => {
        resolve(JSON.parse(todos || '[]'))
      }, 1000)
    })
  },

  async add(title: string): Promise<Todo> {
    // const res = await fetch("/api/todos", {
    //   method: "POST",
    //   body: JSON.stringify({ title }),
    //   headers: { "Content-Type": "application/json" },
    // });
    // return res.json();

    return new Promise(resolve => {
      
      setTimeout(() => {

        const itemsLocal = localStorage.getItem('todos')
        const items = JSON.parse(itemsLocal || '[]')
        console.log('ADD', items)
        const id = items.length + 1
        console.log('id', id)
        const todo = { id, title: title, completed: false } as Todo
        
        items.push(todo)
        localStorage.setItem('todos', JSON.stringify(items))
        resolve(todo)
      }, 1000)
    })
  },

  async delete(id: number): Promise<void> {
    // await fetch(`/api/todos/${id}`, { method: "DELETE" });
    const todosString = localStorage.getItem('todos')
    const todos = JSON.parse(todosString || [])
    
    return new Promise((resolve, reject) => {
      if (todos.length === 0) reject("Todo não encontrado");

        const result = this._todos.filter(todo => todo.id !== id)
        this._todos = result
        console.log({result})
        resolve()
      
    })
  }
}