import React from "react";

  const Parent = () => {
    const [state, setState] = React.useState(true);
    
    //first time ellam nadakkum apram =========================>
    const nonMemoizedFunction = () => {};                       //state change agurappa ellam ithu nadakkum
    const memoizedFunction = React.useCallback(() => {}, []);   //but,callback, state change agurappa nadakkathu
    

    
    React.useEffect(() => {
      console.log("%c useEffect callback with nonMemoizedFunction runs","color:red;");
    }, [nonMemoizedFunction]);
  
    React.useEffect(() => {
      console.log("%c useEffect callback with memoizedFunction runs","color:green;");
    }, [memoizedFunction]);
    
    // console.clear();
    console.log("Parent renders");
    
    
    return (
      <div>
        <button onClick={() => setState((prev) => !prev)}>Toggle state</button> click and see the console
        <MemoizedChildWithNonMemoizedFunctionInProps
          nonMemoizedFunction={nonMemoizedFunction}
        />
        <MemoizedChildWithMemoizedFunctionInProps
          memoizedFunction={memoizedFunction}
        />
         <NonMemoizedChild /> {/*NonMemoizedChild means React.memo use pannirukka matanaga*/}
         <MemoizedChild/>    {/*MemoizedChild means React.memo use pannirupanga*/}
      </div>
      
    );
  }
    
  const MemoizedChildWithNonMemoizedFunctionInProps = React.memo(    //React.memo la props change agurathunala ithu run agaum,but Recat.memo illenalum run agum,because it is NonMemoized function
    ({ nonMemoizedDummyFunction }) => {
      console.log("%c MemoizedChildWithNonMemoizedFunctionInProps renders","color:red;");
      return <div></div>;
    }
  );


  const MemoizedChildWithMemoizedFunctionInProps = React.memo(       //React.memo la props change agala,so ithu run agathu,but Recat.memo illena ithu run agum,because it is Memoized function {memoized function(callback function) should be used inside the React.memo() apatha work agum
    ({ memoizedDummyFunction }) => {
      console.log("%c MemoizedChildWithMemoizedFunctionInProps renders","color:green;");
      return <div></div>;
    }
  );


  const NonMemoizedChild =() => {   
  console.log("%c Non memoized child renders","color:red;");    {/*NonMemoizedChild means React.memo use pannirukka matanaga*/} 
  return <div></div>;
};

const MemoizedChild = React.memo(() => {       {/*MemoizedChild means React.memo use pannirupanga*/}
console.log("%c Memoized child renders","color:green;");
return <div></div>;
});

  export default Parent;


