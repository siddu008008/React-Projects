import React, { Component } from 'react'

export class Counter extends Component {
  constructor(){
    super();
    this.state = {count: 0}
    }
  handleIncrement = () => {
    this.setState({count: this.state.count + 1});
    alert(`Counter: ${this.state.count }`);//callback function( whree state upadted then it showing the value by calling this state.count "example") 

  }
  render() {
    return (
      <div>
        <p>counter:{this.state.count}</p>
        <button onClick={this.handleIncrement}>Increment</button>

      </div>
    )
  }
}

export default Counter
