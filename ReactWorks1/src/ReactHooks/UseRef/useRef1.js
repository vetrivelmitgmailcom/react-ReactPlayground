import { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
//console.group('%c useRef1.js file', 'color: #00ff88;font-weight:bold');
//console.log("head");
export default function UseRef() {
  const [inputValue, setInputValue] = useState("");
const a= useRef(true);
  console.log("==>"+a.current);
  const count = useRef(0);
console.log("start");
  useEffect(() => {
        console.log("useEffect");
  
            if(a.current)
            {
              console.log("if");
              console.log(a.current)

            a.current=false;
            return;
            }
        count.current = count.current + 1;
        console.log("else");
        console.log(a.current)
},[inputValue]);

console.log("out");

  return (
    <>
        {console.log("return")}
      <center>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h2>Render Count: {count.current}</h2>
      </center>
    </>
  );
  // console.groupEnd();
}
