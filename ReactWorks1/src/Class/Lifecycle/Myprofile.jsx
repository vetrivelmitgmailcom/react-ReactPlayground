import React from 'react';
export default class Myprofile extends React.Component {
    componentWillUnmount() {
        // alert("The component named Myprofile is about to be unmounted.");
             alert("Myprofile unmouunted");
        console.log("Myprofile class component unmounted");
      }

    render() {
      return (
        <h1>I am vetrivel from Virudhunagar.</h1>
      );
    }
  }