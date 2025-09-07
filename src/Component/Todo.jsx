import React from "react";

function Todo({todo , index , deleTodo}) {
  return (
    <div className="container-todo-wrap">
      <p>{todo}</p>
      <div className="todo">
        <input type="checkbox" />
        <button onClick={()=> deleTodo(index)}>Delete</button>
      </div>
    </div>
  );
}

export default Todo;
