for(let i=1;i<=5;i++){
    console.log("simran");
}


/*while(condition){
}



do{

}
while(condn);
*/

//for printing strings char one by one
let name="simranjit kaur";
for(let i of name){
    console.log("i=,i");
}

//when we have to print the value but also the content 
// at left like "name"=simran.
let student={
    name:"simran",
    age:18,
    gender:"female",

}
for(let key in student){
    console.log("key=",key,"value=",student[key]);
}

/*STRINGS
let str ="simran";
str.length;
str[0],str[1];
//template literals are special type of strings

/*let student={
    name:simran,
    age:18,
    gender:female,
}*/
let output=`my name is ${student.name} & i am ${student.age} yrs old`;
console.log(output);

/*string methids
str.toUpperCase()
str.toLowerCase()
str.trim()//remove whitespace
str.slice(startTransition,end)
str1.concat(str2)
str.charAt()
*/

