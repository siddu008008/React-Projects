import React, { Component } from 'react'

export class Ex extends Component {
  constructor() {
    super();
    this.state = { message: "guest"};// accsesing the state
  }
  change = () => {
    this.setState({ message: "John" });
  } 
  render() {
    return (
      <div>
        <p>
          Hello,{this.state.message}

        </p>
        <button onClick= {this.change} > change name</button>
        
      </div>
    )
  }
}

export default Ex
