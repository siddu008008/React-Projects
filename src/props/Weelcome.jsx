import React from 'react'

function Welcome({ name, age=30 }) {
  return (
    <div>
      <h2>
        Welcome {name}, you are {age} years old.
      </h2>
      
    </div>
  )
}

export default Welcome
