import React from 'react';
import { memo } from "react";
//https://developer.mozilla.org/en-US/docs/Web/API/Console

function ConsoleAPI(props) {

    //#region Console API
     //#region Instance Methods

    //1.Normal
    console.log("I am Log");
    console.log('%c I am Log with Color', 'color: #00ff88;font-weight:bold');
    console.info("I am Info");
    console.warn("I am warning");   
    console.error("I am Error");
    console.debug("I am Debug");
    //console.clear();



    //2.style the console using function(create a own console function)
    console.todo = function(msg) {
        console.log('%c%s%s%s','color: yellow; background-color: black;', '-', msg, '-');
    }
    
    console.important = function(msg) {
        console.log('%c%s%s%s', 'color: brown; font-weight: bold; text-decoration: underline;', '-', msg, '-');
    }
    //////////////////////////////
    console.todo("This is something that' s need to be fixed");
    console.important("This is an important message");


   //3.Create own Console react component(This component used inside the return statement)
    const Console = prop => (
        console[Object.keys(prop)[0]](...Object.values(prop))
        ,null // null➜ React components must return something
      );

    //4.Console Table
    function Person(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
      }
    const family = {};
    var animals = [
        { animal: 'Horse', name: 'Henry', age: 43 },
        { animal: 'Dog', name: 'Fred', age: 13 },
        { animal: 'Cat', name: 'Frodo', age: 18 }
    ];
   console.table(animals);
   console.log("----------------");
    family.mother = new Person("Janet", "Jones");
    family.father = new Person("Tyrone", "Jones");
    family.daughter = new Person("Maria", "Jones");

    console.table(family);

    //5.Console for Arrays and Objects
     console.dir(animals);  //Don't forget console.dir() for arrays and objects!    
                              //The method console.dir() displays an interactive list of the properties of the specified JavaScript object
     console.dirxml(animals);     //The console.dirxml() method displays an interactive tree of the descendant elements of the specified XML/HTML element


     //6.Assert(It will work based on the consdition)
        const errorMsg1 = "this is odd number";
        const errorMsg2 = "this is even number";
        for (let number = 1; number <= 2; number++) {
        console.log(`Number : ${number}`);    //  console.log("Number : "+number);
        console.assert(number % 2 === 0, "%o", { number, errorMsg1 });     //it will working when [number % 2 === 0 ==> true]
        console.assert(number % 2 !== 0, "%o", { number, errorMsg2 });      //here %o means object->it will print the onject in the console.
        }  

    //7.count() and countReset()
console.count();
console.count();
console.countReset();
console.count();
console.count();
console.log("---------------------");
console.count("Mani");
console.count("Vetri");
console.count("Sarathi");
console.countReset("Mani");
console.countReset("Vetri");
console.countReset("Sarathi");
console.count("Mani");
console.count("Vetri");
console.count("Sarathi");


      //8.group() and groupCollapsed()
        console.group("Level 1");    //The console.group() method creates a new inline group in the Web console
        console.group("Level 2");
        console.groupCollapsed("Level 3");   //The console.groupCollapsed() method creates a new inline group in the Web Console
        console.groupCollapsed("Level 4");
        console.log("console.group() and console.groupCollapsed() Example");
        console.groupEnd();
        console.groupEnd();

      //9.profile() and timeStamp()

        console.profile("My name is Profile");  // The console.profile() starts recording a performance profile (for example, the Firefox performance tool).
        console.timeStamp("My name is Profile");
        console.profileEnd();

     //10.time(),timeLog() and timeEnd()
console.time("I am Timer");
console.timeLog("I am Timer");   //The console.timeLog() method logs the current value of a timer that was previously started by calling console.time().    
console.log("------------");
console.timeEnd("I am Timer");   //it will print the time how much take  //The console.timeEnd() stops a timer that was previously started by calling console.time().

      //11.trace()
        function foo() {
            function bar() {
            console.trace("I am Trace");
            }
            bar();
        }
        
        foo();



    return( 
     <><label style={{color:"red"}}>I am Console API component</label>
    <Console log='I am from Console Component,my name is log' />
    <Console warn='I am from Console Component,my name is warning' />
    <Console info='I am from Console Component,my name is informartion' />
    <Console error='I am from Console Component,my name is error' />
    {/* <Console clear='' /> */}
    </>
  );
  
    //#endregion
    //#endregion

  }

  export default memo(ConsoleAPI);