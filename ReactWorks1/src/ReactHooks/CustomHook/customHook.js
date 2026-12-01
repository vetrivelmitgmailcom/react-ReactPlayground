import { useState, useEffect,useRef } from "react";
import ReactDOM from "react-dom/client";
import UseFetch from './UseFetch';

function CustomHook() {
  const [proxyVisible, setProxyVisible] = useState(false);
  const [visible, setVisible] = useState(true);
  var data="",data1="",data2="",data3="";
  var url="",url1="",url2="",url3="";
  const a= useRef(true);

var change=false;

  useEffect(() => {
     
    if(a.current)
    {
      console.log("if");
      console.log(a.current)

    a.current=false;
    return;
    }
    setProxyVisible(true); 
    setVisible(false);

  }, [change]);





    //#region 
      //  what is Cors error?
      //  =>A CORS error occurs when a web browser tries to access a resource from a different origin than the current page.
    //#endregion
  

    //#region Without CORS Problem====================>()
      //#region normal method
          url="http://localhost:5001/userList3";                         //start the json server--> # npx json-server --watch ./src/data/userList3.json --port 5001 (or) # npx json-server -w ./src/data/userList3.json -p 5001 --> run this command in cmd
          data = UseFetch(url);    
            
      //#endregion
     //#endregion




     //#region with CORS problem=======================>

        //#region method1 (Bypass the CORS Error Using a Browser Extension)
              //url="http://localhost:9000/userList";
              //data = UseFetch(url);                        //start the json server from visual studio extension(like,rest-api-server)
        //#endregion


        //#region (change Proxy server)
 
                      //#region method2(Proxy Server=>set the target server using proxy inside the package.json file)

                        /*If you want to use this method add==> "proxy":"http://localhost:9000" in package.json file
                        {
                          "name": "reactfirst",
                          "version": "0.1.0",
                          "proxy":"http://localhost:9000",    -->target server   syntax:{”proxy”: “<BACK_END_URL>”}.
                        }*/

              
                            // url="/userList";            // -->It is a unrecognized request,it will redirect to "http://localhost:9000"(package.json la proxy la set pannathu) in package.json(commom proxy server for all unrecognized request),i early mentioned,so Final url-> "http://localhost:9000/userList"      
                            // data = UseFetch(url);  

                      //#endregion

                      
                  //#region method3 (Proxy Server=>set the target server inside the middleware)
                      //setProxyVisible(true);//  setVisible(false);   -->it is not workin-->error occured(Too many re-renders. React limits the number of renders to prevent an infinite loop.)

                    
                
                    //change=true;  --> It is important
                    //-->It is a unrecognized request,it will redirect to "http://localhost:9000" in setProxy.js(setProxy la mention pannatha request ellam package.json kku pogirum),so Final url-> "http://localhost:9000/userList"       //If you want to use this method,add the setProxy.js file in the src folder in your project(change setProxy__.js to setProxy.js),inside this file set the proxy server 
                    // url1="/userList";                          //start the json server from visual studio extension(like,rest-api-server)  
                    // data1 = UseFetch(url1);                    //you can mention the particular proxy server for particular unrecognized request
                                                              

                    // url2="/userList2";                     //start the json server from visual studio extension(like,rest-api-server)
                    // data2 = UseFetch(url2); 

                    // url3="/userList3";                     //start the json server--> # npx json-server --watch ./src/data/userList3.json --port 5001 (or) # npx json-server -w ./src/data/userList3.json -p 5001 --> run this command in cmd            
                    // data3 = UseFetch(url3); 
                                                                                                        
                    // console.clear();
                    // fetch('/userList1')   
                    // .then((res) => {console.log(res);});  
                    // fetch('/userList2')   
                    // .then((res) => {console.log(res);});  
                    // fetch('/userList3')   
                    // .then((res) => {console.log(res);});  
                    //#endregion





                    
                  //#region method4 (Using a CORS proxy service(like.Extension==>CORS Anyware))
                    //==>see cors-proxy.js file(Create the proxy server using cors-anywhere service)
                    // const corsProxyUrl = 'http://localhost:8080/';   //temporarily unlock CORS   //see cors-proxy.js
                    // const targetUrl = 'http://localhost:9000/userList'; // Your original API URL         // //start the json server from visual studio extension(like,rest-api-server)
                    // const apiUrl = corsProxyUrl + targetUrl;

                    // url=apiUrl;                   //see the cors-proxy.js file      //start the server using  ==> //#node ./src/cors-proxy.js  (mannually start the server) 
                    // data = UseFetch(url); 




                    /*start the server using  ==> //#node ./src/cors-proxy.js  (mannually start the server)*/ 

                    /*start the server using  ==> //forever tool(automatically start the server) 
                      # npm install -g forever
                      # forever start cors-proxy.js
                      # forever list
                      # forever stop 0 (here, 0 is the index value of the running process) 
                      //alternatively,
                      #forever stop pid (here,pid means process Id)
                    */
                  //#endregion

          //#endregion

    //#endregion


  // let userList = require('../../data/userList3.json');   // or require('./../../data/userList3.json');
  // console.log("A==>",userList);

  return (
    <>
    <center>  
      <h3>(with CORS Error Solution--Browser Extension method and change Proxy server target method)</h3>
          {
        visible &&
        <div>
               <h5>Data :<br/>~~~~~</h5>
               {data &&
                data.map((item) => {
                  return <p key={item.id}>{item.title}</p>;
                })} 
         </div>
      }
      {
        proxyVisible && 
        <div>
        <h3>unrecognized request 1(from proxy server = http://localhost:9000 when using a multiple proxy server not a inner origin(domain,port))</h3>
       <h5>Data1 :<br/>~~~~~</h5>
       {data1 &&
        data1.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })} 

       <h3>unrecognized request 2(from proxy server = http://localhost:9000 when using a multiple proxy server not a inner origin(domain,port))</h3>
       <h5>Data2 :<br/>~~~~~</h5>
      {data2 &&
        data2.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })}
      <h3>unrecognized request 3(from proxy server = http://localhost:5001 when using a multiple proxy server not a inner origin(domain,port))</h3>
      <h5>Data3 :<br/>~~~~~</h5>
      {data3 &&
        data3.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })} 
       </div> 
      }
      </center>
    </>
  );
};


export default CustomHook;