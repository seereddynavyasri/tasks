function myMemoize(fn){
    const cache=new Map();
    return function(...args){
        // we need to convert the array into string because storing keys as array is not reliable
        // because [1,2]===[1,2] false , string unique reference
        const key=JSON.stringify(args);
        if(cache.has(key)){
            console.log("Cached: ",key);
           return cache.get(key);
        }
        console.log("Computed: ",key);
        const result=fn(...args);
        cache.set(key,result);

        return result;
    }
}

const slowAdd = (a, b) => {
  return a + b;
};

const memoAdd = myMemoize(slowAdd);

memoAdd(1, 2); 
memoAdd(1, 2); 
memoAdd(2, 3); 
memoAdd(3, 4); 


