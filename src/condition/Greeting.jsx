import React from 'react'

function Greeting(props) {
  if (props.isLoggedIn) {
    return <h1>Welcome back!</h1> 
  }else {
    return <h1>Please sign up.</h1>   
  }
  return (
    <div>
      
    </div>
  )
}

export default Greeting
