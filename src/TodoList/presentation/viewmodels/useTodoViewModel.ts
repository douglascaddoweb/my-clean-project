import { useEffect, useState } from "react";
import { todoFactory } from "../../di/factories/todoFactory";
import type { Todo } from "../../domain/entities/Todo";
import { useToast } from "../hooks/useToast";

export const useTodoViewModel = () => {
  const getTodos = todoFactory.makeGetTodos();
  const addTodo = todoFactory.makeAddTodo();
  const deleteTodo = todoFactory.makeDeleteTodo();
  const [title, setTitle] = useState<string|undefined>();
  const {success, error} = useToast()

  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    getTodos.execute().then(res => res);
  }, []);
  
  const add = async () => {
    try {
      if (!title) return;
      const newTodo = await addTodo.execute(title);
      setTodos((prev) => [...prev, newTodo]);
      success("Sucesso!",  "Tarefa adicionada com sucesso")
      setTitle(undefined)
    } catch (errorData) {
       error("Erro!", errorData?.toString())
    }
  };

  const remove = async (id: number) => {
    await deleteTodo.execute(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return { todos, add, remove, title, setTitle };
};
