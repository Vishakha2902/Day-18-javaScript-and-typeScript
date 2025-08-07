
//Step 1: Define async getuser() function
function getuser() {
    return __awaiter(this, void 0, void 0, function () {
        var userDiv;
        return __generator(this, function (_a) {
            userDiv = document.getElementById("userInfo");
            userDiv.innerHTML = "Loading user data from API.....!";
            return [2 /*return*/];
        });
    });
}
//Step 2: Fech Data asynchronously from any sample API /fake API
try {
    var response = await fetch("https://jsonplaceholder.typicode.com/user/1");
    //Step 3: Checking if response is Ok.
    if (!response.ok) {
        throw new Error("Network response wasnot ok");
    }
    //Step 4: Convert UI with fetched data.
    var user = await response.json();
    //Step 5: Update UI with fetched data.
    userDiv.innerHTML = `<h3> User INFO: <h3>
                        <p> <strong>Name : </strong>${user.name}</p>
                        <p><strong>Email:</strong>${user.email}</p>
                        <p><strong>City:</strong>${user.city}</P>
                        `;
    
    
    
                        //Step 6: handle error
}
catch (error) {
    userDiv.innerHTML = "<p style = \"colour:red \">;Error:".concat(Error.message, "</p>");
}
