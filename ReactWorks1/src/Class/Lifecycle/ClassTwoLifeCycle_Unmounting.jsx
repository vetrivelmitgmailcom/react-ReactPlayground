// React has only one built-in method that gets called when a component is unmounted:
// *componentWillUnmount()

import React from 'react';
import SampleDiv from './Myprofile'
export default class ClassTwoLifeCycleUnmounting extends React.Component {
    constructor(props) {
      super(props);
      this.state = {show: true};
    }
    hideDiv = () => {
      this.setState({show: false});
    }
    componentWillUnmount() {
        // alert("The component named Myprofile is about to be unmounted.");
             alert("ClassTwoLifeCycleUnmounting unmounted");
        console.log("Myprofile class component unmounted");
      }
    render() {
      let sampleDiv;
      if (this.state.show) {
        sampleDiv = <SampleDiv />;
      };

      return (
        <div>
        {sampleDiv}
        <button onClick={this.hideDiv}>Click me then Hide the above profile</button>
        </div>
      );
    }
  }
  