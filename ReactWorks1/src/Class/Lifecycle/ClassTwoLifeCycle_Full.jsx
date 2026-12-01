//#region Mounting
// Mounting means putting elements into the DOM.
// React has four built-in methods that gets called, in this order, when mounting a component:
// *constructor()
// *getDerivedStateFromProps()
// *render()
// *componentDidMount()
//#endregion

//#region updating
// React has five built-in methods that gets called, in this order, when a component is updated:

// *getDerivedStateFromProps()
// *shouldComponentUpdate()
// *render()
// *getSnapshotBeforeUpdate()
// *componentDidUpdate()

// If the getSnapshotBeforeUpdate() method is present, you should also include the componentDidUpdate() method, otherwise you will get an error.
//#endregion

//#region Unmounting
// React has only one built-in method that gets called when a component is unmounted:
// *componentWillUnmount()
//#endregion
 
import React from 'react'
class ClassTwoLifeCycleFull extends React.Component {
   
    constructor(props) {             
     console.log("constructor");
      super(props);
      this.state = {console:"click&nbsp:&nbspF12&nbsp;to&nbsp;see&nbsp;the&nbsp;console<br/>Thank&nbsp;you<br/><span style=\"color:red;\">If you want to see the overall Life cycle of Class componet click F12 to see the console @Important</span>"};

      //set state possible inside this          
    }
    

static getDerivedStateFromProps(props,state)
{    
console.log("getDerivedStateFromProps");
//set state possible inside this
return null;
}


 render(){
      console.log("render");
      return (
        <> 
        <span style={{color: 'red'}}>[without dangerouslySetInnerHTML() function]</span> 
        <h4>{this.state.console}</h4>
        <span style={{color: 'red'}}>[with dangerouslySetInnerHTML() funtion]</span>
        <h4 dangerouslySetInnerHTML={{ __html: this.state.console }} />
        </>
      );
    }


    componentDidMount() {
        console.log("componentDidMount before");
        //set state possible inside this 
        setTimeout(() => {
          this.setState({text:""})
         //set state possible inside this
          console.log("componentDidMount after");
        }, 1000)
      }
      shouldComponentUpdate() {
        console.log("shouldComponentUpdate");
       //set state not possible inside this
        return true;   //return false;     
      }
    
      getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log("getSnapshotBeforeUpdate");
      //set state not possible inside this 
        return null;
      }
      componentDidUpdate() {
        console.log("componentDidUpdate");
       //set state not possible inside this
      }

      componentWillUnmount() {
        console.log("componentWillUnmount");
        //set state possible inside this
      }
  }


  export default ClassTwoLifeCycleFull;
  