//React has the same events as HTML: click, change, mouseover etc.
//import Iframe from 'react-iframe';     //for refference=>https://www.npmjs.com/package/react-iframe
import '../Style.css';
export default function ReactEvents() {
    const click1 = () => {
      alert("Without Argument");
    }
    const click2 = (a) => {
        alert(a);
      }
      const click3 = (event,a) => {
        //#region Circular json find in these two file.
        //c:/Users/vetrivelm/ReactApp/reactfirst/node_modules/circular-json/build/circular-json.js
        //c:/Users/vetrivelm/ReactApp/reactfirst/node_modules/circular-json/build/circular-json.node.js
        //#endregion
        var CircularJSON = require('circular-json');   //if you want to use CircularJson you should install the Circular Json=>see tha Readme.txt file
        var eventDetails=CircularJSON.stringify(event,null,2);   // //console.log(CircularJSON.stringify(event,null,0)); is equal to console.log(CircularJSON.stringify(event));  //normal Json.stringify() method not working
        alert("Event Type=>"+event.type+"\n"+a+"\n(new line is enable with \\n)");
        alert("Full Event=>"+eventDetails);
        console.log(eventDetails);          //console.log(JSON.parse(eventDetails));
        document.getElementById("circular_json").innerHTML ="<pre>Button Click Event Details</br>" +eventDetails+"</pre><br/>";
        
        // if (window.confirm("Would you like to go to Yahoo !!")) {
        //     window.location.href = "http://www.yahoo.com"
        //   }
          //return eventDetails;  
      }

  
    return (
        <>
      <button onClick={click1}>Button 1</button>
      <button onClick={() => click2("I am from Argument")}>Button 2</button>
      <button onClick={(e) => click3(e,"I am from Argument")}>Button 3</button>
      <div id="circular_json" style={{color:"red"}}></div>
      </>
    );
  }
  