import React from 'react';
//https://developer.mozilla.org/en-US/docs/Web/API/Window

export default function WindowAPI(props) {

    //#region Window API
    //#region Instance Methods

    //1.Alert
alert("I am from WindowAPI file\nI display two times,because the reason is using <React.StrictMode> in Index.js");

    return( 
     <>
     <label style={{color:"red"}}>I am Window API component</label>
    </>
  );
  
    //#endregion
    //#endregion

  }
