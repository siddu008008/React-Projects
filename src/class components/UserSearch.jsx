import React, { Component } from 'react'

export class UserSearch extends Component {
  constructor(){
    super()
    this.state={
      search:"",
      users:["Steave", "Adam", "Bob"]
    }
  }
  UserSearch=(e)=>{
    this.setState({search:e.target.value})
  }
  render() {
    const filteredUsers=this.state.users.filter(user=>
      user.toLowerCase().includes(this.state.search.toLocaleLowerCase())
    )
console.log(filteredUsers)
console.log(this.state.search)
    return (
      <div>
        <input type="text" placeholder="search here" value={this.state.search} onChange={this.UserSearch}/>
        <ul>
          {filteredUsers.map((user , index)=>(
            <li key={index}>{user}</li>
            ))}
        </ul>
        
      </div>
    )
  }
}

export default UserSearch
// import React, { Component } from 'react';

// export class UserSearch extends Component {
//   constructor() {
//     super();
//     this.state = {
//       search: '',
//       users: ['Steave', 'Adam', 'Bob']
//     };
//   }

//   handleSearchChange = (e) => {
//     this.setState({ search: e.target.value });
//   };

//   render() {
//     const filteredUsers = this.state.users.filter(user =>
//       user.toLowerCase().includes(this.state.search.toLowerCase())
//     );

//     return (
//       <div>
//         <input
//           type="text"
//           placeholder="Search here"
//           value={this.state.search}
//           onChange={this.handleSearchChange}
//         />
//         <ul>
//           {filteredUsers.map((user, index) => (
//             <li key={index}>{user}</li>
//           ))}
//         </ul>
//       </div>
//     );
//   }
// }

// export default UserSearch;

