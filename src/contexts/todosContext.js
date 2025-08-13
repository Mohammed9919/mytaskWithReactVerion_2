import { createContext, useContext, useReducer } from "react";
import todosReducer from "../Reducers/todosReducer";
export const TodosContext = createContext([]);
export const DispatchContext = createContext([]);


//* can create two provider , to prevent un wanted value
const TodosProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todosReducer, []);
  return (
    <TodosContext.Provider value={todos}>
      <DispatchContext.Provider value={dispatch}>
      {children}
    </DispatchContext.Provider>
    </TodosContext.Provider>
  );
};

export const useTodos = () => useContext(TodosContext);
export const useTodosDispatch = () => useContext(DispatchContext);
export default TodosProvider;
// export const TodosContext = createContext([]);
