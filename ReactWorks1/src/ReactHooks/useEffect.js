import React from 'react';
import UseEffect_clearTimeout from './useEffect_clearTimeout';

const link={
    "color":"blue",
  }

  const clearTimeout={
    "color":"red",
    "textDecorationLine":"underline"
  }

const useEffect = () => {
  return (
    <>
    <center>

    <h3>see RecatForm1.jsx and RecatForm2.jsx</h3>
    <h3>For Refference <a href="https://www.w3schools.com/react/react_useeffect.asp" target='_blank' style={link}>click here to go "w3.schools.com"</a></h3>
    <h2 style={clearTimeout}>useEffect_clearTimeout()</h2>
     <UseEffect_clearTimeout />   
     </center>
    </>
  )
}

export default useEffect