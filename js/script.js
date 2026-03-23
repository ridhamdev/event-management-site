function registerUser(){

let type = document.getElementById("type").value
let name = document.getElementById("name").value
let email = document.getElementById("email").value
let phone = document.getElementById("phone").value
let organization = document.getElementById("organization").value
let password = document.getElementById("password").value

if(name=="" || email=="" || password=="" || phone=="" || organization==""){
alert("Please fill all fields")
return false
}

let user = {
type:type,
name:name,
email:email,
phone:phone,
organization:organization,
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

if(storedUser.type === "organizer"){
window.location.href="admin.html"
} else {
window.location.href="account.html"
}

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
count = parseInt(localStorage.getItem("techCount")) || 0
count = count + 1
localStorage.setItem("techCount",count)
}

if(event=="startup"){
count = parseInt(localStorage.getItem("startupCount")) || 0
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

function registerEvent(name, date){

    let user = JSON.parse(localStorage.getItem("user"));
    if(!user || user.name === "Guest"){
        alert("Please register or log in first to sign up for an event.");
        window.location.href = "register.html";
        return false;
    }

    // If called directly via form submit
    if(!name && !date) {
        let ename = document.getElementById("ename");
        let eventSelect = document.getElementById("eventSelect");
        if(ename && eventSelect) {
            let eventVal = eventSelect.value;
            name = eventVal === "tech" ? "Tech Conference 2026" : "Startup Meetup";
            date = eventVal === "tech" ? "2026-03-25" : "2026-04-10";
            
            let events = JSON.parse(localStorage.getItem("registrations")) || [];
            let duplicate = events.some(e => e.name === name);
            if(duplicate){
                alert("You are already registered for " + name);
                return false;
            }

            events.push({
                name: name,
                date: date,
                category: "Local",
                location: "Main Hall",
                image: eventVal === "tech" ? "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa" : "https://images.unsplash.com/photo-1556761175-4b46a572b786"
            });
            localStorage.setItem("registrations", JSON.stringify(events));
            sessionStorage.setItem("registrations", JSON.stringify(events)); // User explicit request
            
            let all_participants = JSON.parse(localStorage.getItem("all_participants")) || [];
            all_participants.push({ eventName: name, user: user });
            localStorage.setItem("all_participants", JSON.stringify(all_participants));
            
            let popup = document.getElementById("popup");
            if(popup) {
                popup.style.display="flex";
            } else {
                alert("Thank you for registering!");
            }
            return false;
        }
    } else {
        // Fallback for direct variable calling
        let events = JSON.parse(localStorage.getItem("registrations")) || [];
        events.push({name:name, date:date});
        localStorage.setItem("registrations", JSON.stringify(events));
        sessionStorage.setItem("registrations", JSON.stringify(events)); // User explicit request
        
        let all_participants = JSON.parse(localStorage.getItem("all_participants")) || [];
        all_participants.push({ eventName: name, user: user });
        localStorage.setItem("all_participants", JSON.stringify(all_participants));
        alert("Thank you for registering!");
    }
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

