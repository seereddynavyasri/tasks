Promise.promiseRace = function (functions) {
  return new Promise((resolve, reject) => {
    functions.forEach(fn=>{
        fn()
        .then(resolve,reject)
    }) 
    
  });
};


// const promise1=Promise.promiseRace([
//     ()=> new Promise((_,rej)=>rej("promise2")),
//   ()=>new Promise(res=>res("promise1"))
// ]);
// promise1.then(console.log)
// .catch(console.log);
