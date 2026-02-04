Function.prototype.myBind=function(context={},...args){
    if(typeof this !=="function"){
        throw new Error("function is not callable");
    }
    context.fn=this;
    // always returns new function 
    return function(...newArgs){
         return context.fn(...args,...newArgs);
    };
}

 function greet(city,country){
        return `Hi ${this.name} from ${city} , ${country}`;
 }

const user={name:"Bhavya"};
const boundedGreet=(greet.myBind(user,"RVPM"));
console.log(boundedGreet("India"));
