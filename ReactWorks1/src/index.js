import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import LogRocket from 'logrocket'; 
LogRocket.init('app/id');

const root = ReactDOM.createRoot(document.getElementById('rootVetri'));
//#region method1
root.render(
  // <React.StrictMode>                           {/* In short, StrictMode helps to identify unsafe, legacy, or deprecated APIs/lifecycles. It's used for highlighting possible problems. Since it's a developer tool, it runs only in development mode. It renders every component inside the web app twice in order to identify and detect any problems in the app and show warning messages */}
    <App />
  // </React.StrictMode>
);
//#endregion method1


//#region method2
// root.render(<h1>Hello</h1>);
//#endregion

//#region method3
// const hello = (<h1>Hello</h1>);
// root.render(hello);
//#endregion

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
//reportWebVitals(console.log);
