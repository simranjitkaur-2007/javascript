//array syntax
friends=["shriti","shreyansh","sunaina"];
console.log(friends[1]);
//printing whole array
for(let i=0;i<friends.length;i++){
    console.log(friends[i]);
}
//for=of loop
for(let buddy of friends){
console.log(buddy);
}
/*Push( ) : add to end

Pop( ) : delete from end & return
toString( ) : converts array to string
Concat( ) : joins multiple arrays & returns result

Unshift( ) : add to start

shift( ) : delete from start & return
Slice( ) : returns a piece of the array

Splice( ) : change original array (add, remove, replace)

slice( startIdx, endIdx )

splice( startIdx, delCount, newEl1... )
*/
