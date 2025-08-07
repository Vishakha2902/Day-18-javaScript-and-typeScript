var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right"; //3
})(Direction || (Direction = {}));
// Step 2: Using enum in a function
function move(direction) {
    console.log("Moving: ".concat(Direction[direction]));
    // here in above line Direction[direction] this is a reverse 
    // Direction[2] --> "left"
}
move(Direction.Left); //Output: Moving :Left
move(Direction.Right); //Output: Moving :Left
var randomValue;
//Any disables all type checking
//ex we can use it  when we are not sure about the type during migration or dynamic JSON handeling.
randomValue = "Hello";
console.log(randomValue);
randomValue = 23;
console.log(randomValue);
randomValue = { key: "value" };
console.log(randomValue);
var user;
user = ["Shivay", 24];
console.log("Name:".concat(user[0], ", Age: ").concat(user[1]));
console.log(user);
