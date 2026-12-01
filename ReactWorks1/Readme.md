# ReactWorks1

ReactWorks1 is a hands-on React 18 playground built with Create React App. It demonstrates class components and function components, lifecycle methods, forms, global state, React Hooks, memoization, routing, CSS/Sass, browser APIs, console APIs, custom hooks, and CORS proxy techniques in one runnable application.

## Project overview

The application renders multiple React demonstrations on a single page from `src/App.js`. The examples cover:

- Class components and function components
- Mounting, updating, and unmounting lifecycle methods
- React events and list rendering
- Controlled forms
- Context-based global state
- `useState`, `useEffect`, `useContext`, `useRef`, `useReducer`, `useCallback`, and `useMemo`
- Custom hooks and data fetching
- `React.memo`
- React Router v6 nested routes
- CSS stylesheets, CSS modules, and Sass
- Console and browser/Window APIs
- CORS and proxy server experiments

## Technology stack

- React 18.2
- React DOM 18.2
- React Router DOM 6
- Create React App / React Scripts 5
- Axios
- Material UI and Emotion
- Sass
- React Testing Library and Jest
- LogRocket
- Express, CORS Anywhere, Morgan, and HTTP Proxy Middleware for proxy examples

## Getting started

### Prerequisites

- Node.js
- npm

### Installation

From the project directory:

```powershell
npm install
```

### Run the development server

```powershell
npm start
```

The configured Windows start script uses port `5000`:

```text
http://localhost:5000
```

## Available scripts

| Command | Purpose |
|---|---|
| `npm start` | Starts the CRA development server on port 5000 on Windows |
| `npm run build` | Creates an optimized production build in `build/` |
| `npm test` | Runs Jest tests in watch mode |
| `npm test -- --watchAll=false` | Runs Jest tests once |
| `npm run eject` | Ejects the Create React App configuration; this is irreversible |

## Application structure

```text
ReactWorks1/
├── public/
│   ├── index.html             # HTML template with rootVetri mount point
│   ├── manifest.json          # PWA metadata
│   ├── favicon.ico
│   └── index2.html
├── src/
│   ├── App.js                 # Main page composing all demonstrations
│   ├── index.js               # React entry point and LogRocket initialization
│   ├── App.test.js            # Default CRA smoke test
│   ├── Hello1.js
│   ├── API/                  # Console and browser Window API examples
│   ├── Class/                # Class components and lifecycle examples
│   ├── Css_and_Sass/         # CSS, CSS modules, and Sass examples
│   ├── Extra/                # Events, lists, async, and timeout examples
│   ├── Form/                 # Form and state-management examples
│   ├── Function/             # Function component examples
│   ├── GlobalState/          # Context and provider examples
│   ├── ReactHooks/           # Hook and custom-hook examples
│   ├── ReactMemo/            # React.memo examples
│   ├── Router/               # React Router layout and pages
│   ├── data/                 # Local JSON API data
│   ├── cors-proxy.js         # Optional CORS Anywhere proxy server
│   └── setupProxy____.js     # Example proxy middleware configuration
├── package.json
└── package-lock.json
```

## Routing demonstration

`src/Router/Router1.js` uses React Router v6 with a nested layout route:

- `/` renders `Home`
- `/contact` renders `Contact`
- Other paths render `NoPage`

The shared layout is defined in `src/Router/Layout.js`.

## Global state examples

The project includes two approaches to global state:

- A provider and custom `useGlobalState` hook in `src/GlobalState/GlobalState1.jsx`
- A larger provider example with several state values and functions in `src/GlobalState/GlobalState2.jsx`
- An external-consumer example in `src/GlobalState/GlobalState1_Inner.jsx`

These components demonstrate state sharing without an external state library.

## CSS and styling

The styling demonstrations are located in `src/Css_and_Sass/` and include:

- Regular stylesheets
- CSS modules
- Sass styles
- React inline styles

Global styles are also present in `src/Style.css`, `src/App.css`, and `src/index.css`.

## CORS and proxy examples

The custom hook example demonstrates local data fetching and several CORS options:

1. Fetch directly from a JSON server.
2. Use a browser CORS extension.
3. Configure a CRA package-level proxy.
4. Use `src/setupProxy____.js` with `http-proxy-middleware`.
5. Run `src/cors-proxy.js` as a CORS Anywhere service.

These proxy files are educational examples and are not enabled as one combined backend configuration.

### Example JSON server

```powershell
npx json-server --watch ./src/data/userList3.json --port 5001
```

The custom proxy example may also expect API servers at:

- `http://localhost:9000`
- `http://localhost:5001`
- CORS proxy `http://localhost:8080`

### Optional CORS proxy

```powershell
node ./src/cors-proxy.js
```

The proxy middleware file is named `setupProxy____.js` and is intentionally inactive. CRA proxy middleware is normally loaded from `src/setupProxy.js`; rename or copy the example if a proxy should be enabled.

## Testing and build status

A production build was validated with:

```powershell
npm run build
```

The build succeeds and produces the `build/` directory, but the build reports existing ESLint warnings for unused imports, equality operators, JSX component naming, hook dependencies, and accessibility content.

The existing Jest smoke test currently fails because `src/App.js` renders `src/API/ConsoleAPI.jsx`, which calls browser-specific `console.profile()`. The Jest environment reports that `console.profile` is not available.

The test suite can be run with:

```powershell
npm test -- --watchAll=false
```

## Known limitations

- Many demonstrations are composed into a single page, so all examples run together.
- `index.html` uses the custom mount element `id="rootVetri"` rather than the standard `root` ID.
- `LogRocket.init('app/id')` is currently initialized with a placeholder app ID.
- `public/manifest.json` references `logo192.png` and `logo512.png`, but those files are not present in `public/`.
- Several demo components contain commented alternatives and console/debug output.
- Proxy examples require separate local services and are not started by `npm start`.
- The default CRA test is stale and does not test the actual playground behavior.

## Production deployment

Create the production bundle:

```powershell
npm run build
```

Serve the generated `build/` directory with any static web server, for example:

```powershell
npx serve -s build
``

For React Router route paths to work on a static host, configure the host to rewrite unknown paths to `index.html`.