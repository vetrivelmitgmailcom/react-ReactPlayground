import React from 'react';
import UseCallback_Inner from './useCallback_Inner';

const link={
  "color":"blue",
}
const style={
  "color":"red",
  "textDecorationLine":"underline"
}

const useCallback = () => {
  return (
    <>
    <center>
    <h3>see ReactMemo Folder(see Memo.js and Memo_Inner.js)</h3>
    <h3>For Refference <a href="https://www.w3schools.com/react/react_usecallback.asp" target='_blank' style={link}>click here to go "w3.schools.com"</a></h3>
    <h2 style={style}>UseCallback_Inner</h2>
    <UseCallback_Inner/>
    </center>
    </>
  )
}

export default useCallback;