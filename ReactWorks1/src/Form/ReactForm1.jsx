import React, { useState,useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import '../Style.css';


export default function ReactForm1() {                                             
    const [resetValue, setResetValue] = useState({                     //(or)useState(""); (or) useState({});
      studentName: "",
      age:0,
      email:"",
      dob:"",
      dobTime:"",
      month:"",
      color:"#000000",
      gender:"",
      degree:"",
      languagesKnown:[],
      image:null,
      termsChecked:false,
      password:"",
      address: "",
      hidden:"",
      range:-1,
      search:""
      });


    const [defaultValue, setDefaultValue] = useState({
        studentName: "Vetrivel",
        age:22,
        email:"vetrivelm.it@gmail.com",
        dob:"2003-03-18",
        dobTime: new Date().toISOString().slice(0, -1),
        month:"2003-03",
        color:"#615B5B",
        gender:"Female",
        degree:"bca",
        languagesKnown:["C++","C"],
        image:null,
        termsChecked:false,
        password:"51218489",
        address: "vhnsnc",
        hidden:"i am vetri",
        range:8,
        search:"https://www.google.com/"
        });
        

  const [inputs, setInputs] = useState(defaultValue);                  //error occured when using => useState({defaultValue}); ipdi oru state ah innoru ithukku assign pannurathukku pathil same state la ye default value ah assign pannalam,ana naa ipdi try pannen
 

  const degreeList = [ {id: 1, value: '',name:'..Select..',disabled:true},{id: 2, value: 'b.sc it',name:'B.SC IT',disabled:false},{id: 3, value: 'bca',name:'BCA',disabled:false},{id: 4, value: 'b.sc cs',name:'B.SC CS',disabled:false}];
  const languageList = [{ id: 1, text: "C" },{ id: 2, text: "C++" },{ id: 3, text: "Java" }];      //{ id: "C", text: "C" },
  const genderList=[{id: 1, value: 'Male',name:'gender'},{id: 2, value: 'Female',name:'gender'},{id: 3, value: 'Transgender',name:'gender'}];
 
 //#region useEffect() and setTimeout()
  useEffect(() => {
    setTimeout(() => {
      document.getElementById("result1").innerHTML ="<pre>Handling Form</br>" +JSON.stringify(inputs,null,2)+"</pre><br/>";
    },0);
  },[inputs]);   //this is the best option compare to using setTimeout() only 

  //(or)

  // setTimeout(() => {
  //   document.getElementById("result").innerHTML ="<pre>Handling Form</br>" +JSON.stringify(inputs,null,2)+"</pre><br/>";
  // },0);

  //#endregion





  const handleChange = (event,id,text) => {
    if(event !== undefined)
    {    
          const name = event?.target?.name;
          const value = event?.target?.value;
          if(id!==undefined && text!==undefined)
          {
            if(name=="languagesKnown" && event.target.type=="checkbox")
            {
              console.log(event);                                   
              const languagesKnown_ = inputs.languagesKnown;
          
              // Find index
              const findIdx = languagesKnown_.indexOf(text);   //(text => id)
              // Index > -1 means that the item exists and that the checkbox is checked
              // and in that case we want to remove it from the array and uncheck it
              if (findIdx > -1) {
                languagesKnown_.splice(findIdx, 1);  // At Index position, remove 1 items:
              } else {
                languagesKnown_.push(text);      //(text => id)
              }
              setInputs(values => ({...values, [name]: languagesKnown_}));
              //(or)setInputs(values => {return { ...values, [name]: languagesKnown_ }});
              return;
            }
          }
          else
          {
            if(name=="termsChecked" && event.target.type==="checkbox")
            {
              setInputs(values => ({...values, [name]: !inputs.termsChecked}));
              return;
            }
  
            if(name=="gender" && event.target.type==="radio")
            {
              setInputs(values => ({...values, [name]: value}));
              return;
            }
            if(name=="hidden" && event.target.type==="button")
            {
              setInputs(values => ({...values, [name]: inputs.studentName}));
              return;
            }
          }
          setInputs(values => ({...values, [name]: value}));
     }
  }

  // const onChange = (event,id,text) => {  // onChange = id => {   => this is for single parameter
  // };
  

  const handleSubmit = (event) => {
    event.preventDefault();
    //#region Using CircularJSON
    // var CircularJSON = require('circular-json');  If you want to use this,you should install circularJson
    // alert(CircularJSON.stringify(inputs,null,2));  
    //#endregion
    //#region Using JSON
      alert(JSON.stringify(inputs,null,2));
    //#endregion

    console.log("When submit => ",inputs);   //console.log("When submit => "+inputs);-->it will be printed object only not json format
  }

  const handleReset = (event) => {     //(or)async function handleReset(event){} 
    event.preventDefault();
    //#region method1(assign empty state to another state when reset the state)
       setInputs(resetValue,  setTimeout(() => {            //(or)     setInputs(resetValue);
        console.log("When Reset=>",inputs);
      },1000));
    //#endregion

    //#region method2(assign empty state to another state when reset the state)
  //   setInputs(values => ({...values,
  //   studentName: "",
  //   age:0,
  //   email:"",
  //   dob:"",
  //   dobTime:"",
  //   month:"",
  //   color:"#000000",
  //   gender:"",
  //   degree:"",
  //   languagesKnown:[],
  //   image:null,
  //   termsChecked:false,
  //   password:"",
  //   address: "",
  //   hidden:""}));
  //   console.log({inputs});
  //#endregion
   

}




  return (
    <>
    <div className="left">
    <form onSubmit={handleSubmit} onReset={handleReset} method="POST" encType="multipart/form-data">
      <label>Student name :&nbsp;
      <input 
        type="text" 
        name="studentName" 
        value={inputs.studentName||""}           // value={inputs.username||""} is equalto value={inputs.username}  defaultValue={""}    
        onChange={handleChange}                           //(or)onChange={(e)=>handleChange(e)}
      />
      </label><br/>
      <label>Email :&nbsp;
        <input 
          type="email" 
          name="email" 
          value={inputs.email || ""} 
          onChange={handleChange}   
          autoComplete="email"    
        />
        </label><br/>
      <label>Age :&nbsp;
        <input 
          type="number" 
          name="age" 
          value={inputs.age || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Date of Birth :&nbsp;
        <input 
          type="date" 
          name="dob" 
          value={inputs.dob || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Fav Color :&nbsp;
        <input 
          type="color" 
          name="color" 
          value={inputs.color || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Birth Month:&nbsp;
        <input 
          type="month" 
          name="month" 
          value={inputs.month|| ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Date of Birth with Time :&nbsp;
        <input 
          type="datetime-local" 
          name="dobTime" 
          value={inputs.dobTime || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Gender :&nbsp;
        {genderList.map((element) => <CreateGenderOptions key={element.id} value={element.value} name={element.name} onChange_={handleChange} state={inputs}/>)}
        </label><br/>
        <label>Degree :&nbsp;
        <select name="degree" value={inputs.degree||""} onChange={handleChange}>
        {degreeList.map((element) => <CreateDegreeOptions key={element.id} value={element.value} name={element.name} status={element.disabled} />)}
      </select>
 </label><br/>
        <label>Languages Known :&nbsp;<br/>
          {languageList.map((element) => <CreateLanguageOptions key={element.id} id={element.id} text={element.text} onChange_={handleChange}  state={inputs} />)}
        </label><br/><br/>
        <label>Address :&nbsp;</label><br/>
        <textarea value={inputs.address || ""} name="address" onChange={handleChange} rows={10} cols="50"/>     
        {/* <textarea value={textarea} defaultValue="This is TextArea"  name="textarea1" onChange={handleChange} rows={10} cols="50"/>      */}
        {/* Warning: ReactForm2 contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both) */}
        <br/>
        <label>Upload your Image :&nbsp;
        <input 
          type="file" 
          name="image" 
          value={inputs.image || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <input
            type="checkbox"
            name="termsChecked"
            checked={inputs.termsChecked}
            onChange={handleChange}
          />&nbsp;
           <label>I accept the terms and conditions
        </label><br/><br/>
        <label>Create Password :&nbsp;
        <input 
          type="password" 
          name="password" 
          value={inputs.password || ""} 
          onChange={handleChange}   
          autoComplete="current-password"
        />
        </label><br/>
        <label>Hidden Value :&nbsp;
        <input 
          type="hidden" 
          value={inputs.hidden || ""}       
        />
        <input 
          type="button"  
          name="hidden"
          value={"Change hidden value from Student Name" || ""} 
          onClick={handleChange}       
        />
        </label><br/>
        <label>Range :&nbsp;
        <input 
        style={{"accentColor":"red"}}
          type="range" 
          name="range" 
          min="0" max="10" step="1"
          value={inputs.range || ""} 
          onChange={handleChange}       
        />
        <input
        style={{"accentColor":"green"}}
          type="range" 
          name="range" 
          min="0" max="10" step="1"
          value={inputs.range || ""} 
          onChange={handleChange}       
        />
        </label><br/>
        <label>Search :&nbsp;
        <input
          type="search"     //type="url"
          name="search" 
          value={inputs.search || ""} 
          onChange={handleChange}       
        />
        </label><br/><br/>
        <input type="submit" value="Save" className="leftButton" style={{color:"green",fontSize:"20px"}}/><br/><br/>
        <input type="reset" value="Reset" className="leftButton" style={{color:"red",fontSize:"20px"}}/><br/><br/>
    </form>
    </div>
    <div id="result1" className="right" style={{color:"red",fontSize:"20px"}}></div>
    </>
  )
}




function CreateDegreeOptions(props) { 
  return <option value={props.value} disabled={props.status}>{props.name}</option>;
}

function CreateGenderOptions(props) { 
    return <label><input type="radio" value={props.value} name="gender" onChange={props.onChange_} checked={props.state.gender===props.value} />{props.value}</label>;
  }

function CreateLanguageOptions(props) { 
    return <label><input type="checkbox" name="languagesKnown" onChange={(event) => props.onChange_(event,props.id,props.text)} checked={props.state.languagesKnown.includes(props.text)}/>{props.text}&nbsp;&nbsp;</label>;    //(language.text => language.id)
  }
