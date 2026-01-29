import TodoList from "./components/TodoList";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import { Checkbox, Container, Input, touchRippleClasses } from "@mui/material";
import { useEffect, useState } from "react";
import { v4 } from "uuid";

const TODO_APP_STORED_KEY = 'TODO_APP';
function App() {
  const [todoList, setTodoList] = useState([]);
  const [textInput, setTextInput] = useState("");
  const [loaded, setLoaded] = useState(false);
  useEffect(() =>{
    if (loaded) return;
    const STORED = localStorage.getItem(TODO_APP_STORED_KEY);
    if (STORED){
      setTodoList(JSON.parse(STORED));
    }
    setLoaded(true);
  }, [])

  useEffect(() => {
    if (!loaded) return ;
    console.log(todoList)
    localStorage.setItem(TODO_APP_STORED_KEY, JSON.stringify(todoList));
  }, [todoList, loaded])

  const onTextInputChange = (e) => {
    setTextInput(e.target.value);
  }

  const onAddBtnClick = (e) => {
    setTodoList([...todoList, {id:v4(), name:textInput, isCompleted: false }]);
    setTextInput("");
  }

  const todoToggle = (id) => {
    setTodoList((prevState) => 
      prevState.map((todo) => 
        todo.id === id ? {...todo, isCompleted: true} : todo  
      ))
  }

  const todoDelete = (id) => {
    setTodoList((prevState) => 
      prevState.filter((todo) => todo.id !== id)
    )
  }

  return (
    <div className="ctn-main">
      <h3>TodoList Here</h3>
      <TextField 
        name="add-todo" 
        placeholder="Add todo"
        value={textInput}
        sx={
          {
            marginBottom: "10px",
            paddingBottom:"5px",
            padding: "2px"
          }
        }
        InputProps={{
          endAdornment:(
            <InputAdornment >
              <Button disabled={!textInput} onClick={onAddBtnClick}>Add</Button>
            </InputAdornment>
          ),
        }}
        onChange={onTextInputChange}
        ></TextField>
        <div>Danh sách việc cần làm:</div>
        <TodoList 
          todoList={todoList}
          todoToggle={todoToggle}
          todoDelete={todoDelete}
        />
    </div>
  );
}

export default App;
