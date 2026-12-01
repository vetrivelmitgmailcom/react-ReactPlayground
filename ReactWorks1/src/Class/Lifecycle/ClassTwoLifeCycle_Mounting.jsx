// Mounting means putting elements into the DOM.
// React has four built-in methods that gets called, in this order, when mounting a component:
// *constructor()
// *getDerivedStateFromProps()
// *render()
// *componentDidMount()

import React from 'react'
class ClassTwoLifeCycleMounting extends React.Component {
    constructor(props) {                      //It run only one time when component get Initialized.
        console.log("run first");
      super(props);
      this.state = {num1: 5,num2: 5};             //text: this.props.text => props value ah state la inga assign panna kudathu,getDerivedStateFromProps la assign pannanum
      console.log("a=>"+this.state.num1);
    }
// The getDerivedStateFromProps() method is called right before rendering the element(s) in the DOM.
// This is the natural place to set the state object based on the initial props.=> important
// It takes state as an argument, and returns an object with changes to the state.


static getDerivedStateFromProps(props,state) {       //error occured when using this method without static
    console.log("run second");
    console.log("b=>"+state.num1);
    //constructor la state ah asign pannalena kooda,inga color1 nu direct ah kudukkurathu state mathiri consider pannikiruthu
return {num1:state.num1+12,color1: props.color,text1:props.text };  //this keyword illama direct ah state and props value ah access panalam,natural ah props ah state kku ingatha assign pannuvom(this keyword potta error varum)

}

 render(){
        console.log("run third");
        console.log("c=>"+this.state.num1);
      return (
        <>  
        <h1>num1={this.state.num1}&nbsp;&nbsp;num2={this.state.num2}&nbsp;&nbsp;sum={this.state.num1+this.state.num2}</h1>      
        <h1>My Favorite Color is {this.state.color1}</h1>{/*color1 and text1 apdinra state property ah constructor la create ye panala but getDerivedStateFromProps() method moolama create pannirukom */}
        <h1>My Text is {this.state.text1}</h1>
        </>
      );
    }


    componentDidMount() {
        console.log("run fourth first");
        console.log("d1=>"+this.state.num1);
        setTimeout(() => {
          this.setState({color:"white",num1:1000 })
          console.log("run fourth second");
          console.log("d2=>"+this.state.num1);
        }, 1000)
      }
    
  }

  
  export default ClassTwoLifeCycleMounting;
  