import React from 'react'

function Usagegreeting(props) {
  function change() {
    props.isloggedin = !props.isloggedin;
    console.log(props.isloggedin);
  }
  return (
    <div>
      <button onClick={change}> change</button>
      <h2>
        {props.isloggedin? "welcome back!": "Please sign up."}
      </h2>
      
    </div>
  )
}

export default Usagegreeting
