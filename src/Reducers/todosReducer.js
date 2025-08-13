//~ we use UUID libaray to generate unique id
import { v4 as uuidv4 } from "uuid";

//* can you use if statment but react say use switch is better for read
//* Reducer decide the new state from return , not the function of setState
export default function reducer(currentTodos, action) {
  switch (action.type) {
    case "added": {
      let updatedTodos = [
        ...currentTodos,
        {
          id: uuidv4(),
          title: action.payload.title,
          details: "",
          isCompleted: false
        }
      ];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "deleted": {
      const updatedTodos = currentTodos.filter(
        (t) => t.id !== action.payload.id
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "updated": {
      const updatedTodos = currentTodos.map((t) =>
        t.id === action.payload.id
          ? {
              ...t,
              title: action.payload.title,
              details: action.payload.details
            }
          : t
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "get": {
      const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? currentTodos;
        return storageTodos;
     
    }
    case "toggledCompleted": {
       const updatedTodos = currentTodos.map((t) =>
      t.id === action.payload.id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
      }  
    default: {
      throw Error("Unkonwn Action", action.type);
    }
  }
}

//* Mutation is changing the contents of an object or array without creating a new reference , Creating a new reference instead is an immutable update
//* when you use Context with state , you can mutate the state , beacuse the state in this case is just the value send by the Contecxt --> but this is bad practice
//* but in the useReducer taht not allowed you really edit the state
