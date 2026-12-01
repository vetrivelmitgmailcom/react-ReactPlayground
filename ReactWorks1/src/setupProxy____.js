const { createProxyMiddleware } = require('http-proxy-middleware');
const morgan = require('morgan');
//this file(setupProxy.js) runs only once when the project first start
//if you want to use "http-proxy-middleware" you should install
//=>npm install http-proxy-middleware --save-dev


 // Log all HTTP requests to the Terminal
 //log required details
 function customLogger(tokens, req, res) {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens.res(req, res, 'content-length'), '-',
    tokens['response-time'](req, res), 'ms',
  ].join(' ');
}

//log full details
// function customLogger(tokens, req, res) {
//   return [
//     tokens,'-',req,'-',res
//   ].join(' ');
// }




//#region method1
module.exports = function (app) {                      //syntax:[app.use(path, proxy)]
      // Log all HTTP requests to the console
      app.use(morgan(customLogger));    //otput is displayed in terminal ==>output:GET /userList 304  - 22.482 ms lile this

 
 
    //#region Inner method1
  // app.use('/userList',
  //   createProxyMiddleware({                                               //createProxyMiddleware(['/api', '/ajax', '/someotherpath'], {...})
  //   target: 'http://localhost:9000', 
  //   changeOrigin: true,     //It also work when changeOrigin: false, 
  //   })
  // );
  // app.use('/userList2',
  // createProxyMiddleware({                                                 //createProxyMiddleware(['/api', '/ajax', '/someotherpath'], {...})
  // target: 'http://localhost:9000', 
  // changeOrigin: true,     //It also work when changeOrigin: false, 
  //   })
  // );
  //#endregion

  //#region Inner method2 (Inner method 1 equal to Inner method 2)
  app.use(
    createProxyMiddleware(['/userList/**', '/userList2/**'], {                                //createProxyMiddleware(['/api', '/ajax', '/someotherpath'], {...})
      target: 'http://localhost:9000',                                                        //start the json server from visual studio extension(like,rest-api-server)
      changeOrigin: true,       //It also work when changeOrigin: false,                       // " /userList/** "->means exact path   and   " /userList"->ipdi eruntha </userList> and</userList2> rendaium point pannum                                                                                         
    }),
    createProxyMiddleware(['/userList3/**'], {                                                 //createProxyMiddleware(['/api', '/ajax', '/someotherpath'], {...})
      target: 'http://localhost:5001',                                                        //start the json server--> # npx json-server --watch ./src/data/userList3.json --port 5001 (or) # npx json-server -w ./src/data/userList3.json -p 5001 --> run this command in cmd           
      changeOrigin: true,       //It also work when changeOrigin: false,                      // " /userList/** "->means exact path   and   " /userList"->ipdi eruntha </userList> and</userList2> rendaium point pannum                                                                                    
    })
  );
  //#endregion
};
//#endregion
