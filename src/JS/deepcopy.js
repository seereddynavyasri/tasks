function deepCopy(obj){
  if(obj===null || typeof obj!=="object"){
    return obj;
  }
  // array
  if(Array.isArray(obj)){
    let copyArr=[];
    for(let item of obj){
      copyArr.push(deepCopy(item));
    }
    return copyArr;
  }

  // objects
  let newObj={};
  for(let key in obj){
    if(obj.hasOwnProperty(key)){
        newObj[key]=deepCopy(obj[key]);     
    }
  }
  return newObj;
}

const obj={
  a:1,
  b:{c:2}
}

console.log(deepCopy(obj));