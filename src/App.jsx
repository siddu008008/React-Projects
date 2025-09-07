import React, { useState } from "react";
import "./App.css";
import InputContainer from "./Component/InputContainer";
import TodoContainer from "./Component/TodoContainer";
import Greeting from "./condition/Greeting";
import Login from "./condition/Login";
import Usagegreeting from "./condition/Usagegreeting";
import Notification from "./condition/Notification";
import Welcome from "./props/Weelcome";
import { Counter } from "./class components/Counter";
import Ex from "./class components/Ex";
import Input from "./class components/Input";
import UserSearch from "./class components/UserSearch";

function App() {
  const [inputVal, setInputVal] = useState("");
  const [todos, setTodos] = useState([]);

  function writeTodo(e) {
    setInputVal(e.target.value);
  }
  function addTodo() {
    if (inputVal != "") {
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      setInputVal("");
    }
  }
  function deleTodo(todoIndex) {
    setTodos((prevTodos) =>
      prevTodos.filter((prevTodos, prevTodosIndex) => {
        return prevTodosIndex != todoIndex;
      })
    );
  }
  console.log(todos);
  return (
  <>

      <main>
      <div>
        <h1>Todo List Items</h1>
        <InputContainer
          inputVal={inputVal}
          writeTodo={writeTodo}
          addTodo={addTodo}
        />
        <TodoContainer todos={todos} deleTodo={deleTodo} />
      </div>
    </main>
  </>
  
       


  );
}

export default App;





 {/* <Greeting isLoggedIn={true} /> */}
        {/* <Login loggedIn={true} /> */}
        {/* <Login loggedIn={false} /> */}
        {/* <Usagegreeting isloggedin={false} /> */}
        {/* <Notification hasNotification={true} /> */}
        {/* <Welcome name="John" /> */}
        {/* <Welcome/> */}
        {/* <Counter/> */}
        {/* <Ex/> */}
        {/* <Input/> */}
        {/* <UserSearch/> */}