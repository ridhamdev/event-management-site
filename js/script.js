function registerUser(){

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let password = document.getElementById("password").value

if(name=="" || email=="" || password==""){
alert("Please fill all fields")
return false
}

let user = {
name:name,
email:email,
password:password
}

localStorage.setItem("user", JSON.stringify(user))

alert("Registration successful")

window.location.href="login.html"

return false
}

function loginUser(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let storedUser = JSON.parse(localStorage.getItem("user"))

if(!storedUser){
alert("No account found")
return false
}

if(email === storedUser.email && password === storedUser.password){

localStorage.setItem("username", storedUser.name)
localStorage.setItem("email", storedUser.email)

alert("Login successful")

window.location.href="account.html"

}else{

alert("Invalid email or password")

}

return false
}

function validateEvent(){

let name = document.getElementById("ename").value
let phone = document.getElementById("phone").value

if(name == ""){
alert("Name required")
return false
}

if(phone.length != 10){
alert("Enter valid phone number")
return false
}

alert("Event Registered Successfully")
return true

}

function closePopup(){
let popup = document.getElementById("popup")
if(popup){
popup.style.display="none"
}
}

function increaseParticipants(event){

let count

if(event=="tech"){
count = parseInt(localStorage.getItem("techCount")) || 120
count = count + 1
localStorage.setItem("techCount",count)
}

if(event=="startup"){
count = parseInt(localStorage.getItem("startupCount")) || 80
count = count + 1
localStorage.setItem("startupCount",count)
}

}

function loadCounters(){

let tech = localStorage.getItem("techCount")
let startup = localStorage.getItem("startupCount")

let techElement = document.getElementById("techCount")
let startupElement = document.getElementById("startupCount")

if(tech && techElement){
techElement.innerText = tech
}

if(startup && startupElement){
startupElement.innerText = startup
}

}

function registerEvent(name,date){

let events = JSON.parse(localStorage.getItem("registrations")) || []

events.push({
name:name,
date:date
})

localStorage.setItem("registrations", JSON.stringify(events))

alert("Thank you for registering!")

}

function openEvent(event){

let modal = document.getElementById("eventModal")

if(!modal) return

modal.style.display = "flex"

document.getElementById("modalTitle").innerText = event.name
document.getElementById("modalLocation").innerText = event.location
document.getElementById("modalDate").innerText = event.date
document.getElementById("modalObjective").innerText = event.objective
document.getElementById("modalImage").src = event.image

}

function closeEvent(){

let modal = document.getElementById("eventModal")

if(modal){
modal.style.display = "none"
}

}

function loadAccountEvents(){

let events = JSON.parse(localStorage.getItem("registrations")) || []

let list = document.getElementById("upcoming-list")

if(!list) return

list.innerHTML=""

events.forEach(function(e){

let li = document.createElement("li")

li.innerText = e.name + " - " + e.date

list.appendChild(li)

})

}

/* Load functions safely without overriding other scripts */

window.addEventListener("load", function(){

let track = document.getElementById("eventsTrack");

if(track){

let scroll = 0;

setInterval(function(){

scroll += 1;

if(scroll >= track.scrollWidth - track.clientWidth){
scroll = 0;
}

track.scrollLeft = scroll;

}, 20);

}

});

