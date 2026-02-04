Function.prototype.myApply=function(context={},argsArray){

    if(typeof this !=="function"){
        throw new Error("function is not callable.");
    }
    context.fn=this;

    //handling null or undefined values
    context=context??globalThis;

    // if the values are primitive convert into objects
    context=Object(context);


    // if array is truthy ->keep it 
    // if array is fasly ->undefined (spreading undefined throws error) so we replacing with empty array
    argsArray=argsArray || [];

    // invoke with array
    const result=context.fn(...argsArray);
    // clean up
    delete context.fn;

    return result;

}
 function greet(city,country){
        return `Hi ${this.name} from ${city} , ${country}`;
 }

const user={name:"Bhavya"};
console.log(greet.myApply(user,["RVPM","India"]));