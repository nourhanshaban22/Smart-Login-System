// signup
var nameinput=document.getElementById('name')
var emailinput=document.getElementById('email')
var passwordinput=document.getElementById('password')
var namealert=document.getElementById('nameAlert')
var emailalert=document.getElementById('emailAlert')
var passwordalert=document.getElementById('passwordAlert')
var successalert=document.getElementById('successalert')
var accountexist=document.getElementById('accountexist')
var tryalert=document.getElementById('tryagain')
var login=document.getElementById('login')
var useraccount;

if(localStorage.getItem('users') == null){
    useraccount=[];
}else{
    useraccount=JSON.parse(localStorage.getItem('users'))
}

function SignUp(){
    validation();
    userExist()
    if(validation() == true && userExist() == false){
          var users={
    name: nameinput.value,
    email: emailinput.value,
    password: passwordinput.value
    }
    useraccount.push(users)
    localStorage.setItem('users',JSON.stringify(useraccount))
     login.classList.replace('d-none','d-block')
    successalert.classList.replace('d-none' ,'d-block')

    }else{
        tryalert.classList.replace('d-none' ,'d-block')
    }
   
}



// validation for Name
function validationName(){
    // 1- make regex 
    var regex= /[A-Za-z]{4,20}$/
    // 2- test regex to apply text
    if(regex.test(nameinput.value) == true && nameinput.value != ''){
        nameinput.classList.add('is-valid')
        nameinput.classList.remove('is-invalid')
        namealert.classList.replace('d-block' , 'd-none');
        return true;
    }else{
         nameinput.classList.add('is-invalid')
        nameinput.classList.remove('is-valid')
          namealert.classList.replace('d-none' ,'d-block');
        return false;
    }
}

// validation for Email
function validationEmail(){
    // 1- make regex 
    var regex= /@[a-z]{4,15}(\.com)$/
    // 2- test regex to apply text
    if(regex.test(emailinput.value)== true && emailinput.value !=''){
        emailinput.classList.add('is-valid')
        emailinput.classList.remove('is-invalid')
        emailalert.classList.replace('d-block' , 'd-none');
        return true;
    } else{
        emailinput.classList.add('is-invalid')
        emailinput.classList.remove('is-valid')
        emailalert.classList.replace('d-none', 'd-block');
        return false;
    }
}

// validation for password
function validationPassword(){
    // 1- make regex 
    var regex= /^.{8,20}$/
    // 2- test regex to apply text
    if(regex.test(passwordinput.value)== true && passwordinput.value !=''){
        passwordinput.classList.add('is-valid')
        passwordinput.classList.remove('is-invalid')
        passwordalert.classList.replace('d-block' , 'd-none');
        return true;
    } else{
        passwordinput.classList.add('is-invalid')
        passwordinput.classList.remove('is-valid')
        passwordalert.classList.replace('d-none', 'd-block');
        return false;
    }
}
/////////////////validation 
function validation(){
    validationName()
    validationEmail()
    validationPassword()
    if(validationName() == true && validationEmail()== true && validationPassword()== true){
        return true;
    }else {
        return false;
    }
}

////
function userExist(){
    for(var i=0 ; i<  useraccount.length; i++ ){
        if(useraccount[i].name.toLowerCase() == nameinput.value.toLowerCase() ||
         useraccount[i].email.toLowerCase() == emailinput.value.toLowerCase()){
         accountexist.classList.replace('d-none', 'd-block')
         nameinput.classList.remove('is-valid')
         emailinput.classList.remove('is-valid')
         passwordinput.classList.remove('is-valid')
          return true
         }
    }
    return false
}
////////////////////////////////////////////login////////////////////////////////////////////////////////
function Login(){
    var emaillogin=document.getElementById('email')
    var passwordlogin=document.getElementById('password')
    var loginbtn=document.getElementById('loginBtn')
    var signup=document.getElementById('signup')
    var fillalert=document.getElementById('fillalert')
    var wrongalert=document.getElementById('wrongalert')

    if(emaillogin.value =='' || passwordlogin.value ==''){
     fillalert.classList.replace('d-none', 'd-block')
     return false;
    }

    for(var i=0 ; i<useraccount.length ; i++){
        if(useraccount[i].email.toLowerCase() == emaillogin.value.toLowerCase() &&
           useraccount[i].password.toLowerCase() == passwordlogin.value.toLowerCase()){
            localStorage.setItem('loginuser', JSON.stringify(useraccount[i].name))
             console.log("All accounts:", useraccount);
            window.location.href='./welcome.html'
            return true;
           }
    }

    fillalert.classList.add('d-none');
    wrongalert.classList.remove('d-none');
     console.log("Login failed");
   return false;
}
////////////////////////////////welcom page//////////////////////////////////////
 function Welcome(){
    var username= JSON.parse(localStorage.getItem('loginuser'))
    var welcomename=document.getElementById('welcomename')
    welcomename.innerHTML= "Welcome " + username
 }
 function Logout(){
    localStorage.removeItem('loginuser')
    window.location.href="./index.html"
 }