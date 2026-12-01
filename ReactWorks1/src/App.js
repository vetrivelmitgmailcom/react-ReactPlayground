'use strict';
// import logo from './logo.svg';
import './Style.css';
import './App.css';
import Hello1 from './Hello1';  //(or)import Hello from './Hello.js';
import {_Car1 as _CarOne,_Car2,_Car4} from './Class/ClassOne';
import _DefaultCar3 from './Class/ClassOne';
import ClassTwoLifeCycleMounting from './Class/Lifecycle/ClassTwoLifeCycle_Mounting';
import ClassTwoLifeCycleUpdating from './Class/Lifecycle/ClassTwoLifeCycle_Updating';
import ClassTwoLifeCycleUnmounting from './Class/Lifecycle/ClassTwoLifeCycle_Unmounting';
import ClassTwoLifeCycleFull from './Class/Lifecycle/ClassTwoLifeCycle_Full';
import {Car1_ as CarOne_,Car2_} from './Function/FunctionOne.jsx';
import DefaultCar3_ from './Function/FunctionOne.jsx';
import Who from './Function/ComponentInsideComponent';
import With_SetTimeOut_and_Async_Classcomponent from './Extra/With_setTimeOut_and_async_ClassComponent';
import Without_SetTimeOut_and_Async_Functioncomponent from './Extra/Without_setTimeOut_and_async_FunctionComponent.jsx';
import ReactEvents from './Extra/ReactEvents';
import ReactList from './Extra/ReactList';
import ReactForm1 from './Form/ReactForm1';
import ReactForm2 from './Form/ReactForm2';
import GlobalState1 from './GlobalState/GlobalState1';
import GlobalState1_Inner from './GlobalState/GlobalState1_Inner';
import GlobalState2 from './GlobalState/GlobalState2';
import ConsoleAPI from "./API/ConsoleAPI";
import WindowAPI from "./API/WindowAPI";
import ReactMemo from './ReactMemo/Memo';
import CSS_and_SASS from './Css_and_Sass/CSS_and_SASS';
import Router1 from './Router/Router1';
import UseState from './ReactHooks/useState';
import UseEffect from './ReactHooks/useEffect';
import UseContext from './ReactHooks/useContext';
import UseRef1 from './ReactHooks/UseRef/useRef1';
import UseRef2 from './ReactHooks/UseRef/useRef2';
import UseRef3 from './ReactHooks/UseRef/useRef3';
import UseReducer from './ReactHooks/UseReducer';
import UseCallback from './ReactHooks/useCallback';
import UseMemo from './ReactHooks/useMemo';
import CustomHook from './ReactHooks/CustomHook/customHook';


function App(props) {
  const colors = { first: "red", second: "green",third:"blue" };
  const greenClr = "green";
  

  return (
    <>   
     <Hello1/> 
    <hr/><hr/> 
     <center><h1>ClassOne</h1></center>
    <_CarOne colors={colors}/>
    <_Car2 colors={colors}/>
    <_DefaultCar3 colors={colors}/>
    <_Car4 text="Click me"/>
    <center><h1>ClassTwoLifeCycle_Mounting</h1></center>
    <ClassTwoLifeCycleMounting color="color1" text="clr1"/>
    <center><h1>ClassTwoLifeCycle_Updating</h1></center>
    <ClassTwoLifeCycleUpdating color="color1" text="clr1"/>
    <center><h1>ClassTwoLifeCycle_Unmounting</h1></center>
    <ClassTwoLifeCycleUnmounting />
    <center><h1>ClassTwoLifeCycle_Full</h1></center>
    <ClassTwoLifeCycleFull count={1} />
                                                     <hr/><hr/>


 
    <center><h1>React Events</h1></center>
    <ReactEvents/>
    <br/>
    <center><h1>React List</h1></center>
    <ReactList/> 

                                                      <hr/><hr/>


    <center><h1>React Form1(without using Global State and Function)</h1></center>
    <ReactForm1/> 
    <center><h1>React Form2(using Global State and Function)</h1></center>
    <ReactForm2/>
    <hr/><hr/> 


    
    <center><h1>FunctionOne</h1></center>
    <CarOne_ color="red"/>
    <Car2_ color={greenClr}/>
    <DefaultCar3_ color={colors.third}/>
    <br/>


    <center><h1>Component Inside Component(function component)</h1></center>
    <Who/>
    <hr/><hr/> 


     
    <center><h1>setTimeOut() and async() Function (Using Class component)</h1></center>
    <With_SetTimeOut_and_Async_Classcomponent/> 
    <center><h1>without setTimeOut() and async() Function (Using Function component)</h1></center>
    <Without_SetTimeOut_and_Async_Functioncomponent/>
    <hr/><hr/>
    <center><h1>GlobalState 1 (used Inside the page with Initialize one state within the provider)</h1></center>
    <GlobalState1/>
    <center><h1>GlobalState1_Inner (used Outide the page - export GlobalState 1 and import GlobalState 1)</h1></center>
     <GlobalState1_Inner/>
     <center><h1>GlobalState 2 (used Inside the page with Initialize three state and Four function within the provider)</h1></center>
     <GlobalState2/> 
     <hr/><hr/> 



      <center><h1>Console Component(see the console for result)</h1></center>
        <ConsoleAPI/> 
        <center><h1>Window Component()</h1></center>
        <WindowAPI/>
      <hr/><hr/>



          <center><h1>React Memo(see the console for the result,then you can see the file,change it,then check console)</h1></center>
         <ReactMemo/>
                                                        <hr/><hr/>

                                                        
         <center><h1>React CSS and SASS</h1></center>
         <CSS_and_SASS/>
         <hr/><hr/> 
         <center><h1>React Router</h1></center>
         <Router1/>
         <hr/><hr/>  
         <center className="ReactHooks"><h1>React Hooks</h1></center>
        <center className="ReactHooks"><h1>1.useState()</h1></center> 
        <UseState/>   
        <center className="ReactHooks"><h1>2.useEffect()</h1></center> 
        <UseEffect/> 
        <center className="ReactHooks"><h1>2.useContext()</h1></center> 
        <UseContext/>  
      <center className="ReactHooks"><h1>3.useRef()</h1></center> 
      <center><h3>(1).Does Not Cause Re-renders</h3></center> 
      <UseRef1/>
      <center><h3>(2).Accessing DOM Elements</h3></center> 
      <UseRef2/> 
       <center><h3>(3).Tracking State Changes</h3></center> 
      <UseRef3/> 
      <center className="ReactHooks"><h1>4.useReducer()</h1></center> 
      <UseReducer/> 
      <center className="ReactHooks"><h1>5.useCallback()</h1></center> 
      <UseCallback/> 
       <center className="ReactHooks"><h1>5.useMemo()</h1></center> 
      <UseMemo/> 
      <center className="ReactHooks"><h1>6.React Custom Hooks</h1></center> 
      <CustomHook/>


         

    </>
  );
}

export default App;


//#region 
// output:
// run first
// a=>5
// run first
// a=>5
// run second
// b=>5
// run second
// b=>5
// run third
// c=>17
// run third
// c=>17
// run fourth first
// d1=>17
// run fourth first
// d1=>17
// -----------------------
// run fourth second
// d2=>17
//  run fourth second
// d2=>17
// second
// b=>1000
// run second
// b=>1000
// run third
// c=>1012
// run third
// c=>1012
 //#endregion