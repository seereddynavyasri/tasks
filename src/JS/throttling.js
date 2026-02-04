function throttling(fn,limit){
    let inThrottle=true;
    return function(...args){
        if(inThrottle){
           fn.apply(this,args);
           inThrottle=false;
           setTimeout(()=>{
            inThrottle=true;
           },limit);
        }
    }
}

// function handleScroll() {
//   console.log("Scroll event fired");
// }

// const throttledScroll = throttle(handleScroll, 1000);

// window.addEventListener("scroll", throttledScroll);
