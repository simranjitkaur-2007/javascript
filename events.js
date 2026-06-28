btn.onclick = ( ) => {
console.log("btn was clicked");
}
//after clicking on btn it will show the given text..



//event object gives all the details of the opted event
node.event = (e) => {
//handle here
}


//sabse best hai event listener and most used.





/* node.addEventListener( event, callback )

node.removeEventListener( event, callback )

*Note : the callback reference should be same to remove*/


/*Qs. Create a toggle button that changes the screen to dark-mode when clicked & light-mode
when clicked again.*/
let modebtn=document.querySelector("#mode");
let currMode=("light");
modebtn.addEventListener("click",()=>{
    if(currMode==="light"){
        currMode="dark";
    }
    else {
        currMode="light";
        document.querySelector("body").style.backgroundColor="white";}
        console.log(currMode);
    
}
);