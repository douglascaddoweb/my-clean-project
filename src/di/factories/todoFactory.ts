import { AddTodo } from "../../applications/usecases/todo/AddTodo";
import { DeleteTodo } from "../../applications/usecases/todo/DeleteTodo";
import { GetTodos } from "../../applications/usecases/todo/GetTodo";
import { TodoRepositoryHttp } from "../../infrastructure/repositories/TodoRepositoryHttp";

const repo = new TodoRepositoryHttp();

export const todoFactory = {
  makeGetTodos: () => new GetTodos(repo),
  makeAddTodo: () => new AddTodo(repo),
  makeDeleteTodo: () => new DeleteTodo(repo),
}