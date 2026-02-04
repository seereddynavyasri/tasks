Function.prototype.myCall=function(context={},...args){

    if(typeof this !== "function"){
        throw new Error("function is not callable");
    }

    // checks the null or undefined -> refers to globalThis 
    context=context??globalThis;
    // if passed arguments were primitive we need to convert them into object
    context=Object(context);

    context.fn=this;
    // temporarly store 
    const result=context.fn(...args);
    // clean up 
    delete context.fn;

    return result;
    
}

function greet(name,age){
    console.log( `Hi ${name} has ${age} from ${this.city}`);

}

const person={city:"RVPM"};
greet.myCall(person,"Navya",20);