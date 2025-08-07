enum Direction{
    Up,//0
    Down,//1
    Left,//2
    Right//3
}

// Step 2: Using enum in a function

function move(direction: Direction) {
    console.log(`Moving: ${Direction[direction]}`);
    // here in above line Direction[direction] this is a reverse 
    // Direction[2] --> "left"
}

move(Direction.Left)//Output: Moving :Left

move(Direction.Right)//Output: Moving :Left

let randomValue: any;
//Any disables all type checking
//ex we can use it  when we are not sure about the type during migration or dynamic JSON handeling.

randomValue = "Hello";
console.log(randomValue);

randomValue = 23;
console.log(randomValue);


randomValue = {key:"value"};
console.log(randomValue);

let user: [string, number];
user = ["Shivay", 24];
console.log(`Name:${user[0]}, Age: ${user[1]}`);
console.log(user);