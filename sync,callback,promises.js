/* synchronized=with sequence;
asynchronous= no seq as sum part may take longer time to execute.
therefore the preceeding ststement will be executed.hence we use
setTimeout.

setTimeout(hello,3000); //hello will be printed after 3 secs*/

/* CALLBACK
 EG-
 function sum(a,b){
 console.log(a+b);
}
 function calculator(a,b,sumCallback){
 sumCallback(a,b);
 }

 calculator(1,2,sum);


 same using arrow function
 const sum = (a, b) => {
  console.log(a + b);
};

const calculator = (a, b, callback) => {
  callback(a, b);
};

calculator(1, 2, sum);

 */


/*CALLBACK USING ARROW FUNCTION(MOST USED)*/

function getData(dataId,getNextData){
setTimeout(()=>{
  console.log("data",dataId);
if(getNextData){
  getNextData();
}
},2000);
} 
getData(1,()=>{
  getData(2,()=>{
    getData(3);
  });
});
/* 2 2 sec ke baad data 1,2 and 3 aajaega*/

/*now this looking complex therefore lets make ir interesting*/
function getData(dataId,getNextData){
setTimeout(()=>{
  console.log("data",dataId);
if(getNextData){
  getNextData();
}
},2000);
} 
getData(1,()=>{
  console.log("data 2 loading.....");
  getData(2,()=>{
    console.log("data 2 loading.....");
    getData(3);
  });
});
//this is nested callback hell.
// to solve this callback hell promises,we will use PROMISES.
 

//promises syntax:-
let promise=new Promise((resolve,reject)=>{
  resolve(123);
});
  //fulfilled
  
  let promises=new Promise((resolve,reject)=>{
  reject("error");
});
  //rejected
  // 


//ye data dega after 2 secs but promise immediately hi dedega
function getData(dataId,getNextData){
  return new Promise((resolve,reject)=>{
setTimeout(()=>{
  console.log("data",dataId);
if(getNextData){
  getNextData();
}
},2000);
 }
 );
} 

/*
promise.then( ( res ) => { .... } )

promise.catch( ( err ) ) => { .... } )
*/