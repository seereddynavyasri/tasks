var promiseallSettled=function(functions){
    // each function returns a promise
    return new Promise((resolve,reject)=>{
        const result=[];
        let completed=0;  // to store the count  how many promises resolved
        // edge case
        if(functions.length===0){
            resolve([]);
            return;
        }

        functions.forEach((fn,idx)=>{
          fn()
          .then(value=>{
            result[idx]={
                status:"fulfilled",
                value
            };
            

        })
          .catch((err)=>{
                result[idx]={
                    status:"rejected",
                    reason:err
                }
          })
          .finally(()=>{
             completed++;
             if(completed===functions.length){
                resolve(result);
             }
          })
        });
    })
}

// const promise=promiseallSettled([
//   ()=>new Promise(res=>res("p1")),
//   ()=> new Promise((_,rej)=>rej("p2"))
// ]);

// promise.then(console.log);