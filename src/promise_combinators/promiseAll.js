// polyfill for promise all

Promise.promiseAll=function(functions){
    // each function returns a promise
    return new Promise((resolve,reject)=>{
        const result=new Array(functions.length);
        let completed=0;  // to store the count  how many promises resolved
        // base case
        if(functions.length===0){
            resolve([]);
            return;
        }

        functions.forEach((fn,idx)=>{
          fn()
          .then(value=>{
            result[idx]=value;
            completed++;

            if(completed === functions.length){
                resolve(result);

            }

        })
          .catch(err=>{
                reject(err);
          });
        })
    })
}

// const promise=Promise.promiseAll([
//   ()=>new Promise(res=>res("p1")),
//   ()=> new Promise(res=>res("p2"))
// ]);

// promise.then(console.log);


// when one of the promise is rejected
// const promise2=Promise.promiseAll([
//   ()=>new Promise(res=>res(10)),
//   ()=> new Promise((_,rej)=>rej(20))
// ]);

// promise2.then(console.log).catch(console.log)