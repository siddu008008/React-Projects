import React from 'react'

function Notification(props) {
  return (
    <div>
      <h2>
        Dsahbord Notification
      </h2>
      {props.hasNotification && <p style={{color:"red"}}> you have new message </p>}

    </div>
  )
}

export default Notification
