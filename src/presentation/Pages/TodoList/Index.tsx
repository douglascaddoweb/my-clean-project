import { useTodoViewModel } from "../../viewmodels/useTodoViewModel"

const TodoList = () => {
    const {todos, add, remove, title, setTitle} = useTodoViewModel()
    
    return (
    <>    
        <header>
        <div className="container">
            <h1>Todo List</h1>
        </div>
        </header>
        <main>
        <div className="container">
            <div className="form">
            <input type="text" 
                value={title === undefined ? '' : title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="Digite sua tarefa" />
            
            <button onClick={add}>Adicionar</button>
            </div>
        </div>
        <div className="container">
            <div className="list">
            <ul>
                {
                todos.map((todo, index) => {
                    return (
                    <li key={index}>{todo.title} - <button onClick={() => remove(todo.id)}>X</button>  
                    </li>
                    )
                })
                }
            </ul>
            </div>
        </div>
        </main>
    </>
    )
}

export default TodoList