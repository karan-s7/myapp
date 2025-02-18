// import logo from './logo.svg';
// import './App.css';
// import { hover } from '@testing-library/user-event/dist/hover';
// import React from 'react';

// function App() {
  // return (
  //   React.createElement("div",null,
  //     React.createElement("h1",null,"Hello World!"),
  //     React.createElement("h2",null,"Hello Karan!"),
  //   ),
  //   React.createElement("div",null,
  //     React.createElement("h3",null,"Im Awesome!"),
      
  //   )
  // )
//   const x = 5;
//   return (
//     x === 5 ? <h2>True</h2> : <h2>False</h2>
//   );
// }
  // let myStyle={
    
  //   color: 'white',
  //   padding: '10px',
  //   fontFamily: 'Arial',
  //   fontSize: '20px',
  //   fontWeight: 'bold',
  //   textDecoration: 'none',
  //   cursor: 'pointer'
  // }
  // let Styles = {
  //   listStyleType: 'none',
  //   margin: '0',
  //   padding: '0',
  //   overflow: 'hidden',
  //   backgroundColor: 'black',
    
  // };
  // return (
  //   React.createElement("h1",{style:{color: 'red',textAlign: 'center'}}
  //     , "Hello World!"
  //   )
  // )
    // // <div className="App">
    //   {/* <header className="App-header">
    //     <img style ={myStyle}src={logo} className="App-logo" alt="logo" /> */}
    //     {/* <ul style={Styles}>
    //       <li>Home</li>
    //       <li>File</li>
    //       <li>Edit</li>
    //       <li>View</li>      
                  
    //               </ul> */}
   

//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

import React, { Component } from 'react';
class App extends Component {
render(){
  return(
    React.createElement("h1",{style:{color:'red',backgroundColor:'black'}},"Hello World")
  )
}
}

export default App;
