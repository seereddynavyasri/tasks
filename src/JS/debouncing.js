function debounce(fn,delay){
     let timer;
     return function(...args){
        clearTimeout(timer);

        timer=setTimeout(()=>{
        fn.apply(this,args)
        },delay);
     }
};

const res=debounce(console.log,1000);
res("hello");
res("world");