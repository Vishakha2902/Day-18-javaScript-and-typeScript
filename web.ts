//Step 1: Define async getuser() function
async function getuser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading user data from API.....!"

}





//Step 2: Fech Data asynchronously from any sample API /fake API
 try {
     const response = await fetch("https://jsonplaceholder.typicode.com/user/1"); 

    
//Step 3: Checking if response is Ok.

if(!response.ok){
    throw new Error("Network response wasnot ok");
}
//Step 4: Convert UI with fetched data.
const user = await response.json();
 



//Step 5: Update UI with fetched data.

userDiv.innerHTML = `
 <h3> User INFO: <h3>
 <p> <strong>Name : <?strong>${user.name}</p>
 <p><strong>Email:</strong> ${user.email}</p>
<p><strong>City:</strong> ${user.address.city}</p>
        `;
//Step 6: handle error
 
 }catch(error){
userDiv.innerHTML = `<p style = "colour:red ">;Error:${Error.message}</p>`
}
