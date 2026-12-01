// React has five built-in methods that gets called, in this order, when a component is updated:

// *getDerivedStateFromProps()
// *shouldComponentUpdate()
// *render()
// *getSnapshotBeforeUpdate()
// *componentDidUpdate()

// If the getSnapshotBeforeUpdate() method is present, you should also include the componentDidUpdate() method, otherwise you will get an error.



import React from 'react'
class ClassTwoLifeCycleUpdating extends React.Component {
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
        <div><pre>{JSON.stringify(this.state,null,"  ") }</pre></div>   {/*(or){JSON.stringify(sampleJson,null,2) } */}
        <h1>num1={this.state.num1}&nbsp;&nbsp;num2={this.state.num2}&nbsp;&nbsp;sum={this.state.num1+this.state.num2}</h1>      
        <h1>My Favorite Color is {this.state.color1}</h1>{/*color1 and text1 apdinra state property ah constructor la create ye panala but getDerivedStateFromProps() method moolama create pannirukom */}
        <h1>My Text is {this.state.text1}</h1>
        <center><h1>ClassLifeCycleUpdating lines starting</h1></center>
        <h3 id="div1"></h3>
        <h3 id="div2"></h3><br/><br/>
        </>
      );
    }


    componentDidMount() {
        console.log("run fourth first");
        console.log("d1=>"+this.state.num1);
        setTimeout(() => {
          this.setState({color:"white",num1:1000 })    //state la erukkuarathu color1,but ipa color nu oru stae value add panniruken,inga add pannale state la add agirum
          console.log("run fourth second");
          console.log("d2=>"+this.state.num1);
        }, 1000)
      }
    
  

  shouldComponentUpdate() {
    return true;     //return false; try this and after see the result
  }
  
//   static getDerivedStateFromProps(props,state) { }
getSnapshotBeforeUpdate(prevProps, prevState) {
    document.getElementById("div1").innerHTML ="<pre>Before the update, the state was</br>" +JSON.stringify(prevProps,null,2)+"<br/>Before the update, the props was </br>" + JSON.stringify(prevState,null,2)+"</pre><br/>";
    console.log(prevProps,prevState);  //[console.log(prevProps+prevState);] (or) [console.log(prevProps+""+prevState);]=> this type of loging print it object so if you want to print the object values(JSON format) you can use [console.log(prevProps,prevState);]
    if(prevProps.color=="color1")
    {
      return "Thank you";
    }
      return null;
  }
  componentDidUpdate(prevProps, prevState,snapshot) { 
    console.log(prevProps,prevState,snapshot); 
    document.getElementById("div2").innerHTML ="<pre>The after update props is " + JSON.stringify(this.props,null,2)+ "<br/>The after update state is " + JSON.stringify(this.state,null,2)+"</pre><br/>";
  }
}
  export default ClassTwoLifeCycleUpdating;
  