import React, { Component } from 'react'

export class Input extends Component {
  constructor(){
    super()
      this.state={name: ""};
  }
  handlechange=(e)=>{
    this.setState({name:e.target.value})
  }


  render() {
    return (
      <div>
        <input type ="text" placeholder ="Type your " value ={this.state.name} onChange={this.handlechange }/>
        <p>
          hello,{
            this.state.name
          }
        </p>
      </div>
    )
  }
}

export default Input
