//#region first (using Async() function)
import React from 'react';
import "../Style.css";

  export default class setTimeOut_and_async_with_ClassComponent extends React.Component {      //function name must be start with a upper case letter.but class component not like this
    constructor() {
        super();            
        this.state = {text: "",words:0,letters:0};
      }

    calculation = (e) => {
        this.setState({text:e},async () => {
            console.log("a=>"+e);
            console.log("b=>"+this.state.text);
            var word = this.state.text.split(/\s+/).filter( function(x) { return Boolean(x); }).length;     //arr.filter(Boolean) is the same as writing: arr.filter( function(x) { return Boolean(x); }); 
            var letter = this.state.text.split(/\s+/).join("").length;                                      //split() method return the array
            this.setState({words:word});
            this.setState({letters:letter});
           });
    }

 

    render() {
        return(
            <div><br></br>
              whenever you run see the console : <br/><br/>
              <textarea rows={10} cols={60} placeholder="Enter your text" value={this.state.text} onChange={(e)=>this.calculation(e.target.value)}></textarea><br></br>
              <div><span className="redColor">No of words = {this.state.words}</span><br></br><span className="redColor">No of letters = {this.state.letters}</span></div>
            </div>
          )
    }
  }
  //#endregion

  //#region second(using setTimeOut() function)
//   import React from 'react'
//   export default class LK2 extends React.Component {

//     constructor() {
//         super();            
//         this.state = {text: "",words:0,letters:0};

//       }
//     calculation = (e) => {
//         this.setState({text:e});
//         setTimeout(() => {
//             console.log("a=>"+e);
//             console.log("b=>"+this.state.text);
//             var word = this.state.text.split(/\s+/).filter(Boolean).length;    //arr.filter(Boolean) is the same as writing: arr.filter( function(x) { return Boolean(x); }); 
//             var letter =  this.state.text.split(/\s+/).join("").length;                               //split() method return the array
//             this.setState({words:word});
//             this.setState({letters:letter});
//           }, 0)
//     }

 

//     render() {
//         return(
//             <div><br></br>
//                whenever you run see the console : <br/><br/>
//               <textarea rows={10} cols={60} placeholder="Enter your text" value={this.state.text} onChange={(e)=>this.calculation(e.target.value)}></textarea><br></br>
//               <div>No of words = {this.state.words}<br></br>No of letters = {this.state.letters}</div>
//             </div>
//           )

//     }

//   }
  //#endregion