import React, { createContext, useContext, useState } from 'react';


//#region primary process(Create Global State)

// Step 1: Create a context
const GlobalStateContext = createContext();


// Step 2: Create a provider component to wrap your app
export const GlobalStateProvider = ({ children }) => {


  // Define your initial state here
  const [globalState, setGlobalState] = useState({count: 0 });


   //Provider is inbuild function for providing the Globalcontext
   //separate provider(GlobalStateProvider) will have a separate states
  return ( 
    <GlobalStateContext.Provider value={{ globalState, setGlobalState }}>           
     {children}
    </GlobalStateContext.Provider>
  );
};

 

// Step 3: Create a custom hook to access the global state
export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider(This is own exception)');
  }
  return context;
};
 //#endregion


//#region secondary process(Using Global State)
// Step 4: Use the GlobalStateProvider in your app
export default function GlobalState1() {
    // if you want to use globalState inside your component,you should mention that comppnent inside the "GlobalStateProvider"
  return (
    <GlobalStateProvider>  
      <center>
      <IncrementAndDecrement />     
      <Display/>
      </center>
    </GlobalStateProvider>
  );
}

 
// Step 5: Use the global state in your components
function IncrementAndDecrement() {
  const { globalState, setGlobalState } = useGlobalState();                      //(or)const { globalState, setGlobalState } =  useContext(GlobalStateContext);-->directly use the context
  //(or) const {setGlobalState} = useGlobalState();

  const incrementCount = () => {
      setGlobalState((prevState) => ({...prevState,count: prevState.count + 1}));
};

const decrementCount = () => {
  setGlobalState((prevState) => ({...prevState,count: prevState.count - 1}));
};


return (
  <div>
    <button onClick={incrementCount}>&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;&nbsp;&nbsp;&nbsp;</button>&nbsp;&nbsp;
    <button onClick={decrementCount}>&nbsp;&nbsp;&nbsp;&nbsp;-&nbsp;&nbsp;&nbsp;&nbsp;</button>
  </div>
);
}



function Display() {
   const { globalState, setGlobalState } = useGlobalState();      //(or)const { globalState, setGlobalState } =  useContext(GlobalStateContext);
  //(or) const { globalState} = useGlobalState(); 
return (
  <>
    <br/><div>count : {globalState.count}</div><br/>
  </>
);
}
//#endregion