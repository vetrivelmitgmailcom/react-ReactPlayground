import { useState, useEffect } from "react";

function UseFetch(url){
  const [data, setData] = useState([]);

  
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())                           // //error-> .then((res) => {res.json())}
      .then((data_) => {setData(data_);console.log("data_==>",data_);})
      .catch(error=>{
        console.error("Error==>",error);
      });
  }, [url]);

  return data;
};

export default UseFetch;