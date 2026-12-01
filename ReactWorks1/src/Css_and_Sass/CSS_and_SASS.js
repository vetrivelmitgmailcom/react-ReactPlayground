import { useState } from "react";
import ReactDOM from "react-dom/client";

import styles1 from "./CSS_Stylesheet.css";
import styles2 from "./CSS_Modules.module.css";
import styles3 from './Sass.scss';

const App = () => {

  
  return (
    <>
    {/* .css file na --> className={"a"} && ".module.css" file na --> className={styles2.b} */}
      <div className={"a"} >             
        I am from CSS Style sheet.           
      </div>
      <div className={styles2.b} >
        I am from CSS Modules.               
      </div>
      <div className={"c"} >
        <h2>I am from SASS file.</h2>               
      </div>
      <h1 className={"d"}>I am also from sass file</h1>
    </>
  );
};

export default App;