/*DOM- Dynamic Object Model,the html code can be accessed in js. 
thw whole html code gets converted into an object in javascript
console.log=print
console.dir=print all the doc and properties and methods*/
console.dir(window);
/* ex when user want to change the mode of website from dsrk to light ,
then we to just do by just clicking a button 
and we dont just read the code and make changes in it,
this is done using DOM.
DOM Manipulation

1.)document.getElementById(“Idname”)
(no #used)
Selecting with id
###in css when we need to style, we use
name{
changes
}
but if we want to make changes in id,class,attribute etc of that p/headings etc the 
#name{
changes
}




2.)if we want to make changes in more than one thing then
 we can declare a class and use it in css then:
 .name{
 changes
 }
 therefore;
 Selecting with class

document.getElementsByClassName(“myClass”)
(no . used)

3.)Selecting with tag

document.getElementsByTagName(“p”)


hierarchy
1.body
2.div but in between comes child
in which there is first child and last child.
3.after div comes different tags like<img>,<h>,etc.
and they are called children 
diffenrent children can be located using div.children[index].




div=document.querySelector("div");
to navigate html div element and store it into js.




DOM manipulation:
tagName : returns tag for element nodes
(returns the text inside any tag)

innerText : returns the text content of the element and all its children
(returns all the text of all the tags present in given tag)

innerHTML : returns the plain text or HTML contents in the element
(returns all the text in the given tag plus the tag also inside the given tag)

textContent : returns textual content even for hidden elements
()

#ye to tha ki check krna usme kya likha h, par abhi if we want to make 
changes in html content without going to the html file then we use:
eg:   div.innerText="abcd";


#attributes
getAttribute( attr ) //to get the attribute value
Attributes

setAttribute( attr, value ) //to set the attribute value

if we want to change style in js instead css then we first
locate it using querySelector and then we wrrite:
div.style.backgroundColor="red";
*/

let newbtn=document.querySelector("button");
newbtn.innerText="clickme";
//now if we wnt to add this button into html file then there are following ways:

let div=document.querySelector("div");
div.append(newbtn);

/*
node.append( el ) //adds at the end of node (inside)
Insert Elements

node.prepend( el ) //adds at the start of node (inside)

let el = document.createElement(“div“)

node.before( el ) //adds before the node (outside)

node.after( el ) //adds after the node (outside)

Delete Element

node.remove( ) //removes the node
*/