import { useReducer } from "react";
import ReactDOM from "react-dom/client";

const initialTodos = [
  {
    id: 1,
    title: "Todo 1",
    complete: false,
  },
  {
    id: 2,
    title: "Todo 2",
    complete: false,
  },
];

const reducer = (currentState, action) => {      //<==== dispatch(action);
    console.log("reducer");
    console.log("state=>",currentState);
    console.log("action=>",action);
  switch (action.type) {
    case "COMPLETE":
      return currentState.map((todo) => {
        if (todo.id === action.id) {
          return { ...todo, complete: !todo.complete };
        } else {
          return todo;
        }
      });
    default:
        return currentState;
  }
};


export default function Todos() {
    console.log("main");
  const [todos, dispatch] = useReducer(reducer, initialTodos);   //const [accessState, call_LogicFunction] = useReducer(logicFunction, initialState);
// const [todos, dispatch] = useReducer(reducer, {name:"vetri",age:21}}); 

  const handleComplete = (todo) => {
    console.log("handleComplete");
    dispatch({ type: "COMPLETE", id: todo.id });  // dispatch(action);
  };

  return (
    <>
    <center>
    { console.log("return")}
      {todos.map((todo) => (
        <div key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.complete}
              onChange={() => handleComplete(todo)}
            />
            {todo.title}
          </label>
        </div>
      ))}  
      </center> 
    </>
  );
}