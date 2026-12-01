import { useState, useEffect } from "react";

export default function useEffect_clearTimeout() {
  const [count, setCount] = useState(0);

  useEffect(() => {
        if(count<3)
        {
            let timer = setTimeout(() => {
                    setCount((count) => count + 1);
                }, 1000);

            return () =>{ clearTimeout(timer); }  //whenever we run Application in a strict mode,you should mention the clearTimeout()
                                                  //clearTimeout can also be use when the Application is not in a strict mode,but clearTimneout will not run.
                                                  //(Strictmode use panna kandippa clearTimeout() kudukanum,illena expect panra output varathu)
                                                  //(Strictmode use pannathappa clearTimeout()kudukalam,apdi kuduthalum athu waste)
        }
  }, [count]);


  return <>
        <h2>I've rendered {count} times!</h2>    
        </>
}