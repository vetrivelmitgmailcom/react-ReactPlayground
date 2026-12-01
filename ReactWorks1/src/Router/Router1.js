import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Contact from "./Contact";
import NoPage from "./NoPage";


export default function App() {
  return (
   /* => possible
    <Routes>
         <Route/> + <Route/> + <Route/> + <Route/> 
    </Routes>  


    => Not possible
    <Routes> 
        <GroupRoute/> + <Route/> + <Route/>  
    </Routes>

    
    => Not possible
    <Routes>
         <GroupRoute/> +  <GroupRoute/> 
    </Routes>*/

    <BrowserRouter>
      <Routes>
        {/* //#region Route1 ==>Groups of Route */}
        <Route path="/" element={<Layout />}> 
            <Route index element={<Home />} />
            <Route exact path="contact" element={<Contact />} />
            <Route exact path="*" element={<NoPage />} />
       </Route>  
         {/* //#endregion */}


        {/* //#region Route2 ==>Groups of Route */}
        {/* <Route path="contact" element={<Contact />} /> ==> */}
        {/* //#endregion */}

      </Routes>
    </BrowserRouter>
  );
}