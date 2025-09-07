import React from 'react'
import Todo from './Todo'

function TodoContainer({todos , deleTodo}) {
  return (
   <div className='container-todo'>
    {todos.map((todo , index)=>{
        return (
            <Todo todo={todo}  deleTodo={deleTodo} index={index}/>
        )
    })}
 
</div>
  )
}

export default TodoContainer