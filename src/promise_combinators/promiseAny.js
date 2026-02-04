Promise.promiseAny=function(promises){
    let rejectedCount=0;
    const errors=[];
    if(promises.length===0){
        reject(new AggregateError([],"all promises are rejected"));
        return;
    }
    return new Promise((resolve,reject)=>{
          promises.forEach((fn,idx)=>{
            fn()
            .then(val=>{
                // .then(resolve)
                resolve(val)
                return
            })
            .catch(err=>{
                errors[idx]=err;
                rejectedCount++;

                if(rejectedCount===promises.length){
                    reject(new AggregateError(errors,"all promises rejected"));
                }
            })
          });
    })
};

// const promise=Promise.promiseAny([
//     ()=> new Promise(res=>res(3)),
//     ()=>new Promise((_,rej)=>rej(22))
// ]);
// const promise=Promise.promiseAny([
//     ()=> new Promise((_,rej)=>rej(3)),
//     ()=>new Promise((_,rej)=>rej(22))
// ]);

// promise.then(console.log).catch(err=>console.log(err.errors));
