1.Create React App:
~~~~~~~~~~~~~~~~~~~
        *npx create-react-app my-react-app
        //If you've previously installed create-react-app globally, it is recommended that you uninstall the package to ensure npx always uses the latest version of create-react-app. To uninstall, run this command: npm uninstall -g create-react-app.
        //create-react-app includes built tools such as webpack, Babel, and ESLint
2.<!-- React Directly in HTML -->
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        Index2.html
3.Upgrade to React 18
~~~~~~~~~~~~~~~~~~~~~
        *Upgrading an existing React application to version 18 only requires two steps.
        *npm i react@latest react-dom@latest


        // Before
        import ReactDOM from 'react-dom';
        ReactDOM.render(<App />, document.getElementById('root'));

        // After
        import ReactDOM from 'react-dom/client';
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);




React ES6
~~~~~~~~~
        *ES6 stands for ECMAScript 6
   4.classes
                =>class,constructor with properties,method in classes,inheritance with super() keyword
                =>Arrow Function With Parameters,using Arrow Function is better than normal functions
                //old
                    hello = function() {
                        return "Hello World!";
                        }

                //new
                    hello = () => {
                    return "Hello World!";
                    }

5.Variables
                =>If you use var outside of a function, it belongs to the global scope.

                    If you use var inside of a function, it belongs to that function.

                    If you use var inside of a block, i.e. a for loop, the variable is still available outside of that block.
                    let has a block scope.
                    const has a block scope.
                    The keyword const is a bit misleading.

                    It does not define a constant value. It defines a constant reference to a value.

                    Because of this you can NOT:

                    Reassign a constant value
                    Reassign a constant array
                    Reassign a constant object
                    But you CAN:

                    Change the elements of constant array
                    Change the properties of constant object           

6.Array Methods
        =>const myArray = ['apple', 'banana', 'orange'];
          const myList = myArray.map((item) => <p>{item}</p>)
7.Destructuring
=>Destructing Arrays
                    const vehicles = ['mustang', 'f-150', 'expedition'];
                    const [car, truck, suv] = vehicles;

                    const vehicles = ['mustang', 'f-150', 'expedition'];
                    const [car, truck, suv] = vehicles;


=>Destructuring comes in handy when a function returns an array
                    function calculate(a, b) {
                    const add = a + b;
                    const subtract = a - b;
                    const multiply = a * b;
                    const divide = a / b;

                    return [add, subtract, multiply, divide];
                    }

                    const [add, subtract, multiply, divide] = calculate(4, 7);

=>Destructuring Objects {like json}
                                    const vehicleOne = {
                                    brand: 'Ford',
                                    model: 'Mustang',
                                    type: 'car',
                                    year: 2021, 
                                    color: 'red'
                                    }

                                    myVehicle(vehicleOne);

                                    function myVehicle({type, color, brand, model}) {
                                    const message = 'My ' + type + ' is a ' + color + ' ' + brand + ' ' + model + '.';
                                    }
=>Destructuring nested Objects {like json}
                                    const vehicleOne = {
                                    brand: 'Ford',
                                    model: 'Mustang',
                                    type: 'car',
                                    year: 2021, 
                                    color: 'red',
                                    registration: {
                                        city: 'Houston',
                                        state: 'Texas',
                                        country: 'USA'
                                    }
                                    }

                                    myVehicle(vehicleOne)

                                    function myVehicle({ model, registration: { state } }) {
                                    const message = 'My ' + model + ' is registered in ' + state + '.';
                                    }


8.React ES6 Spread Operator
=>combine array with spread operator(...)
                        const numbersOne = [1, 2, 3];
                        const numbersTwo = [4, 5, 6];
                        const numbersCombined = [...numbersOne, ...numbersTwo];
=>split arrayy with Destructuring.
                        const numbers = [1, 2, 3, 4, 5, 6];

                        const [one, two, ...rest] = numbers;
=>Combine two objects{like json}
                        const myVehicle = {
                        brand: 'Ford',
                        model: 'Mustang',
                        color: 'red'
                        }

                        const updateMyVehicle = {
                        type: 'car',
                        year: 2021, 
                        color: 'yellow'
                        }

                        const myUpdatedVehicle = {...myVehicle, ...updateMyVehicle}
9.React ES6 Modules
            =>Named Exports
                        In-line individually:
                                export const name = "Jesse"
                                export const age = 40
                        All at once at the bottom:
                                const name = "Jesse"
                                const age = 40
                                export { name, age }
            =>Default Exports
                    const message = () => {
                    const name = "Jesse";
                    const age = 40;
                    return name + ' is ' + age + 'years old.';
                    };

                    export default message;
            =>Import 
                    import { name, age } from "./person.js";
                    import message from "./message.js";
10.React ES6 Ternary Operator
            =>authenticated ? renderApp() : renderLogin();


11.React JSX
~~~~~~~~~~~~~
            =>JSX:
                    const myElement = <h1>I Love JSX!</h1>;

                    const root = ReactDOM.createRoot(document.getElementById('root'));
                    root.render(myElement);
            =>Without JSX:
                    const myElement = React.createElement('h1', {}, 'I do not use JSX!');

                    const root = ReactDOM.createRoot(document.getElementById('root'));
                    root.render(myElement);

            =>Expressions in JSX
                    const myElement = <h1>React is {5 + 5} times better with JSX</h1>;

            =>Conditions - if statements
                    React supports if statements, but not inside JSX.
                    To be able to use conditional statements in JSX, you should put the if statements outside of the JSX, or you could use a ternary expression instead:
                    
                    *outside of the JSX code:
                                    const x = 5;
                                    let text = "Goodbye";
                                    if (x < 10) {
                                    text = "Hello";
                                    }

                                    const myElement = <h1>{text}</h1>;

                   *inside of the JSX code:
                                    const x = 5;
                                    const myElement = <h1>{(x) < 10 ? "Hello" : "Goodbye"}</h1>;

12.React Component:
~~~~~~~~~~~~~~~~~~~
            @@ Class components === Function components with Hooks
            @@In older React code bases, you may find Class components primarily used. It is now suggested to use Function components along with Hooks, which were added in React 16.8. There is an optional section on Class components for your reference.
            @@Before React 16.8, Class components were the only way to track state and lifecycle on a React component. Function components were considered "state-less".
              With the addition of Hooks, Function components are now almost equivalent to Class components. The differences are so minor that you will probably never need to use a Class component in React.
              Even though Function components are preferred, there are no current plans on removing Class components from React.

13.React Class
       =>state
       =>Lifecycle of Components


14.React props
    *Props are passed to components via HTML attributes.
    =>const carInfo = { name: "Ford", model: "Mustang" };
    =>const color ="red";

15.React Events
   =>React has the same events as HTML: click, change, mouseover etc.
   =>Circular JSON
     ~~~~~~~~~~~~~
                *https://www.npmjs.com/package/circular-json (for refferences)
                        install:
                        # npm i circular-json
                        # npm install --save circular-json
                        # npm list
                        # npm uninstall circular-json
                *For Example(Node Installation & Usage):
                        var CircularJSON = require('circular-json');
                        console.log(CircularJSON.stringify(event,null,2));
                *For Example(Browser Installation & Usage):
                        var CircularJSON = window.CircularJSON;
                        console.log(CircularJSON.stringify(event,null,2));
                *CircularJSON.stringify(event); (convert json to string)
                **CircularJSON.parse(event);   (convert string to json)


16.React Conditional:
   (1).if Statement
                        if (isGoal)
                        {
                        return <MadeGoal/>;
                        }
                   return <MissedGoal/>;

   (2).Logical && Operator
                return (
                        <>
                                <h1>Garage</h1>
                                {
                                        cars.length > 0 && <h2>You have {cars.length} cars in your garage.</h2>
                                }
                        </>
                             );
   (3). Ternary Operator
                        return (
                        <>
                             { isGoal ? <MadeGoal/> : <MissedGoal/> }
                        </>
                         );            


17.React list
     *Create List with and without key

18.React Forms
        => https://legacy.reactjs.org/docs/forms.html



------------------------------------------------------
18.wait
        => https://learn.coderslang.com/0023-eslint-disable-for-specific-lines-files-and-folders/
        => https://masteringjs.io/tutorials/eslint/disable-line
        => https://masteringjs.io/tutorials/eslint/eslint-disable-next-line 
        => https://stackoverflow.com/questions/64158705/ignore-certain-console-errors-warnings-in-react

------------------------------------------------------

19.Material Ui
   =>I am not working with this concept.but I know this is for React UI.

20.Web Api ---> wait
  =>https://developer.mozilla.org/en-US/docs/Webs
     ==> Console API
        ===> Instance Methods
     ==> WINDOW API ------> wait
        ===> Instance Methods
        ===> Instance Properties

21.React Router
21.React Memo
    =>Using memo will cause React to skip rendering a component if its props have not changed(component placed inside the return statement).This can improve performance.

22.Styling React Using Css
    =>CSS Stylesheet
    =>CSS module 
23.Styling React Using Sass
    =>sass file(.scss)
````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
                                                React Hooks 
                                                ~~~~~~~~~~~
24.useState()
    => https://www.w3schools.com/react/react_usestate.asp
24.useEffect()
    => https://www.w3schools.com/react/react_useeffect.asp
25.useContext()
    =>https://www.w3schools.com/react/react_usecontext.asp
    =>see Globalstate Folder

25.useRef()
    => https://www.w3schools.com/react/react_useref.asp

    (1).Does Not Cause Re-renders

    //all of below mentioned that is works fine in <React.strictmode>(strictmode na tha keela erukkuara ellam,strictmode la illena,no need these all)
    =>use Effect runs two times in initial render(two times run anathukku apram tha useEffect ullaye pogum)
    =>after every render useEffect runs only one time.(example state change)
    =>without useEffect(),useRef() is waste.
    =>If we set any variable outside the function it will render only at initial render(header part->import statement kku aduthu erukkurara part[outside the function]).
    =>initial ah "const a= useRef(0)" nu erukkurappa  "a=1" nu useEffect kku velila set panna first render apa correct ah a=1 nu set agum,again marupadium render agurappa ,starting la erunthu "const a=useState(0) nu set agitu "a=1" nu marupadium assign agum
      inga useEffect kku velila use panna two render kku a=2 tha ethirpatha result,but apdi work agathu,useEffect kulla potta it will work,ethirpatha mathiri two render kkku a=2 kedaikkum
      (For refferece see useRef1.js file) 

     (2).Accessing DOM Elements using Ref keyword in inpt tag

     (3).Tracking State Changes
         =>
             useEffect(() => {
                console.log("useEffect");
                previousInputValue.current = inputValue;  //  It is similar to  getSnapshotBeforeUpdate(prevProps, prevState)
                }, [inputValue]);


26.useReducer()
   =>https://www.w3schools.com/react/react_usereducer.asp
27.useCallback()
28.useMemo()
   =>https://www.w3schools.com/react/react_usememo.asp

29.Three ways to avaoid cors error(cors error is thrown by the browser)
   (0)Normal Method
   (1)****Method1 => Bypass the Error Using a Browser Extension  (this is only for development and testing purpose not production,so In production properly handle CORS in a secure manner)
        Chrome:"Allow CORS:Access-Control-Allow-Origin" (or) "CORS Unblock"
        Edge:"Allow CORS:Access-Control-Allow-Origin" (or) "CORS Unblock"
        Firefox:"CORS Everywhere"(or) "CORS Unblock"
        
   (2)Use a Proxy Server (why the CORS error not ocuured when we use Proxy server? Ans:Proxy server inside the origin((or)inside the project) la erunthu create agirukkum)
      #region Theory
      @==>"https://www.npmjs.com/package/http-proxy-middleware" (important)
      @==> To use proxy in React, you need to==>
           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        *Add a proxy field to your package.json file, for example: "proxy": "http://localhost:9000". This will redirect any unrecognized requests to your API server in development.
         ( 
          "proxy":"https://localhost:5000" ipdi package.json la single proxy server set pannikalam,so any unrecognized request vanthuchuna intha "https://localhost:5000" kku redirect panni vitturum
          for example, fetch('/userList') ipdi '/userList' nu or request varuthuna athu intha project la illathathu,so atha "http://localhost:9000/userList" nu mathirum,multiple proxy server set pannanumna
          athu package.json file la panna mudiyathu,intha file la oru proxy server tha panna mudium,multiple proxy server thani thani request kku assign pannanum na "http-proxy-middleware" ah npm use panni install pannitu pannanum(setProxy.js file la view pannu)
         )

        *Restart the React application by running the npm start command.
        *Remove the API endpoint from the component code and use the pure routes.
        *If you have multiple APIs, you can install the http-proxy-middleware npm package and configure a proxy using it
         (package.json la oru proxy server the kudukka mudium,so thani thani proxy server venumna itha use pannikalam,setProxy.js file ah view pannu)
      #endregion

     ****Method2(single Api->set single request) => set the target server using proxy inside the package.json file
     ****Method3(multiple Api->set multiple request) => set the target server inside the middleware(using http-proxy-middleware)
     ****Method4(create a proxy server using cors-anywhere service)=>see the cors-proxy.js file





















































