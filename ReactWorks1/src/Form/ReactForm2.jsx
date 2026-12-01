import React, { createContext, useContext, useState,useEffect } from 'react';


const GlobalStateContext = createContext();



export const GlobalStateProvider = ({ children }) => {

        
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
    studentName: "Vetrivel M",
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
    search:""
    });
    
    const [globalInputs, setGlobalInputs] = useState({});


    //#region function
    const assignDefaultValue =()=>{
      setGlobalInputs({...defaultValue});
    }

    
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
                const languagesKnown_ = globalInputs.languagesKnown;
            
                // Find index
                const findIdx = languagesKnown_.indexOf(text);   //(text => id)
            
                if (findIdx > -1) {
                    languagesKnown_.splice(findIdx, 1);  // At Index position, remove 1 items:
                } else {
                    languagesKnown_.push(text);      //(text => id)
                }
                setGlobalInputs(values => ({...values, [name]: languagesKnown_}));
                return;
                }
            }
            else
            {
                if(name=="termsChecked" && event.target.type==="checkbox")
                {
                setGlobalInputs(values => ({...values, [name]: !globalInputs.termsChecked}));
                return;
                }
    
                if(name=="gender" && event.target.type==="radio")
                {
                setGlobalInputs(values => ({...values, [name]: value}));
                return;
                }
                if(name=="hidden" && event.target.type==="button")
                {
                setGlobalInputs(values => ({...values, [name]: globalInputs.studentName}));
                return;
                }
            }
            setGlobalInputs(values => ({...values, [name]: value}));
        }
    }


    const handleSubmit = (event) => {
        event.preventDefault();
        //#region Using CircularJSON
        // var CircularJSON = require('circular-json');  If you want to use this,you should install circularJson
        // alert(CircularJSON.stringify(globalInputs,null,2));  
        //#endregion
        //#region Using JSON
        alert(JSON.stringify(globalInputs,null,2));
        //#endregion
        }


    const handleReset =(event)=>{
        event.preventDefault();
        setGlobalInputs({...resetValue});
      }

    //#endregion
      
  return ( 
    <GlobalStateContext.Provider value={{ defaultValue, setDefaultValue,globalInputs,setGlobalInputs,assignDefaultValue,handleChange,handleSubmit,handleReset}}>  
     {children}
    </GlobalStateContext.Provider>
  );
};


 


export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider1111');
  }
  return context;
};


 
export default function App() {
    return (
      <>
      <GlobalStateProvider>
        <ReactForm />
      </GlobalStateProvider>
       </>
    );
  }




  function ReactForm() {
    const { globalInputs,assignDefaultValue,handleChange,handleSubmit,handleReset} = useGlobalState();    


    useEffect(() => {
      setTimeout(() => {
        assignDefaultValue();
      }, 0);
    },[]);
  




    const degreeList = [ {id: 1, value: '',name:'..Select..',disabled:true},{id: 2, value: 'b.sc it',name:'B.SC IT',disabled:false},{id: 3, value: 'bca',name:'BCA',disabled:false},{id: 4, value: 'b.sc cs',name:'B.SC CS',disabled:false}];
    const languageList = [{ id: 1, text: "C" },{ id: 2, text: "C++" },{ id: 3, text: "Java" }];      //{ id: "C", text: "C" },
    const genderList=[{id: 1, value: 'Male',name:'gender'},{id: 2, value: 'Female',name:'gender'},{id: 3, value: 'Transgender',name:'gender'}];
   
   

setTimeout(() => {
  document.getElementById("result2").innerHTML ="<pre>Handling Form</br>" +JSON.stringify(globalInputs,null,2)+"</pre><br/>";
},0)







return (
  <>
  <div className="left">
  <form onSubmit={handleSubmit} onReset={handleReset} method="POST" encType="multipart/form-data">
    <label>Student name :&nbsp;
    <input 
      type="text" 
      name="studentName" 
      value={globalInputs.studentName||""}           
      onChange={handleChange}                           //(or)onChange={(e)=>handleChange(e)}
    />
    </label><br/>
    <label>Email :&nbsp;
      <input 
        type="email" 
        name="email" 
        value={globalInputs.email || ""} 
        onChange={handleChange}   
        autoComplete="email"    
      />
      </label><br/>
    <label>Age :&nbsp;
      <input 
        type="number" 
        name="age" 
        value={globalInputs.age || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Date of Birth :&nbsp;
      <input 
        type="date" 
        name="dob" 
        value={globalInputs.dob || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Fav Color :&nbsp;
      <input 
        type="color" 
        name="color" 
        value={globalInputs.color || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Birth Month:&nbsp;
      <input 
        type="month" 
        name="month" 
        value={globalInputs.month|| ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Date of Birth with Time :&nbsp;
      <input 
        type="datetime-local" 
        name="dobTime" 
        value={globalInputs.dobTime || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Gender :&nbsp;
      {genderList.map((element) => <CreateGenderOptions key={element.id} value={element.value} name={element.name}/>)}
      </label><br/>
      <label>Degree :&nbsp;
      <select name="degree" value={globalInputs.degree||""} onChange={handleChange}>
      {degreeList.map((element) => <CreateDegreeOptions key={element.id} value={element.value} name={element.name} status={element.disabled} />)}
    </select>
</label><br/>
      <label>Languages Known :&nbsp;<br/>
        {languageList.map((element) => <CreateLanguageOptions key={element.id} id={element.id} text={element.text}/>)}
      </label><br/><br/>
      <label>Address :&nbsp;</label><br/>
      <textarea value={globalInputs.address || ""} name="address" onChange={handleChange} rows={10} cols="50"/>     
      <br/>
      <label>Upload your Image :&nbsp;
      <input 
        type="file" 
        name="image" 
        value={globalInputs.image || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <input
          type="checkbox"
          name="termsChecked"
          checked={globalInputs.termsChecked}
          onChange={handleChange}
        />&nbsp;
         <label>I accept the terms and conditions
      </label><br/><br/>
      <label>Create Password :&nbsp;
      <input 
        type="password" 
        name="password" 
        value={globalInputs.password || ""} 
        onChange={handleChange}       
        autoComplete="current-password"
      />
      </label><br/>
      <label>Hidden Value :&nbsp;
      <input 
        type="hidden" 
        value={globalInputs.hidden || ""}       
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
        value={globalInputs.range || ""} 
        onChange={handleChange}       
      />
      <input
      style={{"accentColor":"green"}}
        type="range" 
        name="range" 
        min="0" max="10" step="1"
        value={globalInputs.range || ""} 
        onChange={handleChange}       
      />
      </label><br/>
      <label>Search :&nbsp;
      <input
        type="search"     //type="url"
        name="search" 
        value={globalInputs.search || ""} 
        onChange={handleChange}       
      />
      </label><br/><br/>
      <input type="submit" value="Save" className="leftButton" style={{color:"green",fontSize:"20px"}}/><br/><br/>
      <input type="reset" value="Reset" className="leftButton" style={{color:"red",fontSize:"20px"}}/><br/><br/>
      <input type="button" value="Default" className="leftButton" style={{color:"green",fontSize:"20px"}} onClick={assignDefaultValue}/><br/><br/>
  </form>
  </div>
  <div id="result2"  className="right" style={{color:"red",fontSize:"20px"}}></div>
  </>
)
}
  
 
function CreateDegreeOptions(props) { 
    return <option value={props.value} disabled={props.status}>{props.name}</option>;
  }
  
  function CreateGenderOptions(props) { 
    const { globalInputs,handleChange } = useGlobalState(); 
      return <label><input type="radio" value={props.value} name="gender" onChange={(event) =>handleChange(event, globalInputs.gender,props.value)} checked={globalInputs.gender===props.value} />{props.value}</label>;
    }
  
  function CreateLanguageOptions(props) { 
    const { globalInputs, handleChange } = useGlobalState(); 
      return <label><input type="checkbox" name="languagesKnown" onChange={(event) => handleChange(event,props.id,props.text)} checked={globalInputs.languagesKnown?.includes(props.text)} />{props.text}&nbsp;&nbsp;</label>;    //(language.text => language.id)   //(or)checked={globalInputs.languagesKnown&&globalInputs.languagesKnown.includes(props.text)}-->otherwise error will be thrown
   // return null;
    }
   