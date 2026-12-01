import React, { createContext, useContext, useState } from 'react';
import {GlobalStateProvider,useGlobalState} from './GlobalState1'

export default function GlobalState1_Inner() {
                                   //separate provider(GlobalStateProvider) will have a separate states
    return(
      <GlobalStateProvider>   
        <center>               
        <Increment/>
        </center>
      </GlobalStateProvider>
    );
  }



// Step 4: Use the GlobalStateProvider in your app
function Increment() {
    const { globalState, setGlobalState } = useGlobalState(); 
    
    const incrementCount = () => {
        setGlobalState((prevState) => ({...prevState,count: prevState.count + 1}));
    };
    
    return (
        <div>
          <button onClick={incrementCount}>&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;&nbsp;&nbsp;&nbsp;</button>
              <br/><div>Count : {globalState.count}</div>
         </div>
      );
}

