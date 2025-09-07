import React from 'react'

function Login(props) {
  let button;
  if(props.loggedIn) {
    button = <button>Logout</button>
  }
  else {
    button = <button>Login</button>
  } 
  return (
    <div>
      {button}
    </div>
  )
}

export default Login
