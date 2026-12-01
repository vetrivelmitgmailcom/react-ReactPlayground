import React from 'react'
export class _Car1 extends React.Component {
    render() {
      return <h2>Hi, I am a Car1(Class Component),with Alias Name&nbsp;&nbsp;<span style={{color: this.props.colors.first}}>Color:{this.props.colors.first}</span></h2>;
    }
  }
  export class _Car2 extends React.Component {
    constructor() {
        super();              //it should be mentioned for constructor
        this.state = {color: "green",year: 1964};
      }
    render() {
      return <h2>Hi, I am a Car2(Class Component),Asign normal properties to state&nbsp;&nbsp;<span style={{color: this.state.color}}>Color:{this.state.color}</span>&nbsp;,Year:{this.state.year}</h2>;  //(or)style={{color: this.props.color}}
    }
  }
  


   class _Car3 extends React.Component {
    constructor(props) {
        super(props);
        this.state = {color: props.colors.third};   //(or) this.state = {color: this.props.color};
      }
    render() {
      return <h2>Hi, I am a Car3(Class Component),Asign Class properties to state&nbsp;&nbsp;<span style={{color:this.state.color}}>Color:{this.state.color}</span></h2>;
    }
  }

  export default _Car3;



  export class _Car4 extends React.Component {
    constructor(props) {
        super(props);
        this.state = {backgroundColor: "white"}; 
        this.state = {text: this.props.text}; 
      }
    changeColor = () => {
        this.setState({backgroundColor: "red",text:"Thank you"});
      }
      reset = () => {
        this.setState({backgroundColor: "white",text:"Click me"});
      }
      shouldComponentUpdate() {
        return true;     //return false;
      }
      
      
    render() {
      return <h2>Hi, I am a Car4(Class Component),Changing the state Object&nbsp;
        <button style={{backgroundColor: this.state.backgroundColor}} onClick={this.changeColor}>{this.state.text}</button>
        <button onClick={this.reset}>Reset</button></h2>;
    }
  }
