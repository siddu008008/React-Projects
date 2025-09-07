import React from 'react'

function InputContainer({inputVal , writeTodo , addTodo}) {
  return (
  <div className='container'>
        <input type="text" placeholder='Type your Text' value={inputVal} onChange={writeTodo}  />
        <button onClick={addTodo}>+</button>
      </div>
  )
}

export default InputContainer