import { createContext,useContext,useEffect,useState } from "react";

const TodoContext = createContext();

export const useTodo=()=>useContext(TodoContext);
export const TodoProvider = ({children})=>{
    const[todo, setTodos] = useState(()=>{
        return JSON.parse(localStroage.getItem("todos"))||[];
    })
}