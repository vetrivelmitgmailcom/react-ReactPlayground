import { memo } from "react";
const Memo_Inner = ({empty,list,count2,increment2}) => {
    console.log("%c child render","color:red;");
    //console.log({empty});
    return (
      <>
      <h1 style={{color:"red"}}>Memo_Inner.js</h1><h4>see the console</h4>
      <h2>My List</h2>
        {list.map((l, index) => {
          return <p key={index}>{"=> "+l}</p>;
        })}


      <div className={"a"} >
         Count 2 : {count2}&nbsp;&nbsp;
        <button onClick={increment2}>increment 2</button>
        <h4>here,child render should be happen when you click the increment1 button,see the console</h4>
      </div>
      </>
    );
  };
  
  //export default Memo_Inner;              //see the console and try this(click the count button)
  export default memo(Memo_Inner);
  