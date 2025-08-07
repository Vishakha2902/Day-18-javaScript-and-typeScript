// function getUser(){
    // const userDiv = document.getElementById("Userinfo");
    // userDiv.innerHTML = "Loading user Data ... fromAPI....via...promises"

    //use fetch with .then()  and catch()
    // fetch("https://jsonplaceholder.typicode.com/user/1")
    // .then(response => {
        // if (!response.ok) {
            // throw new Error("nework response was not ok....");
        // }
        // return response.json();//Converting to JSON

    // })
    // .then((user) => {
        //displaying user data
        // userDiv.innerHTML =`
                            // <h3> User INFO: </h3>
                            // <p> <strong>Name: </strong>${user.name}</p>
                            // <p><strong>Email:</strong> ${user.email}</p>
                            // <p><strong>City:</strong> ${user.address.city}</p>
                        //`;
    // })
    // .catch((error) => {
        // userDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</P>`;
    // });

// }


function getUser() {
    const userDiv = document.getElementById("Userinfo");
    userDiv.innerHTML = "Loading user Data ... from API....via...promises";

    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok...");
            }
            return response.json(); // Converting to JSON
        })
        .then((user) => {
            // displaying user data
            userDiv.innerHTML = `
                <h3> User INFO: </h3>
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;
        })
        .catch((error) => {
            userDiv.innerHTML = <p style="color:red;">Error: ${error.message}</p>;
        });
}