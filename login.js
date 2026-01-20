function login(){
    username=document.getElementById("username").value;
    password=document.getElementById("password").value;
    if(username=="priya@gmail.com"&&password=="priya@123")
    {
        alert("login successful")
    }
    else{
        alert("Invalid details")
    }
}