var app = angular.module("eventApp", []);

/* ===========================
   EVENT CONTROLLER
=========================== */

app.controller("eventController", function($scope){

/* USER */

let storedUser = JSON.parse(localStorage.getItem("user"));

$scope.user = storedUser || {
name: "Guest",
email: "Not Signed In"
};


/* EVENTS DATABASE */

$scope.events = [

{
name:"AI Innovation Summit",
location:"Ahmedabad",
date:"2026-04-10",
category:"AI",
participants:320,
image:"https://images.unsplash.com/photo-1555949963-aa79dcee981c",
description:[
"Deep dive into modern AI architectures and tools.",
"Workshops on ML model building and deployment.",
"Live demos of AI products.",
"Ethics and future of AI discussions.",
"Networking with AI engineers."
]
},

{
name:"Startup Pitch Fest",
location:"Mumbai",
date:"2026-04-18",
category:"Startup",
participants:210,
image:"https://images.unsplash.com/photo-1515169067868-5387ec356754",
description:[
"Pitch your startup idea to investors.",
"Funding and scaling strategies.",
"Live mentoring sessions.",
"Startup case studies.",
"Networking with founders."
]
},

{
name:"Cyber Security Conference",
location:"Delhi",
date:"2026-05-02",
category:"Security",
participants:260,
image:"https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
description:[
"Ethical hacking demonstrations.",
"Cyber attack prevention techniques.",
"Workshops on encryption.",
"Security tools training.",
"Industry expert talks."
]
},

{
name:"UI/UX Design Bootcamp",
location:"Bangalore",
date:"2026-05-10",
category:"Design",
participants:180,
image:"https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e",
description:[
"Design thinking fundamentals.",
"Figma and prototyping.",
"User research techniques.",
"Portfolio building.",
"Real-world design tasks."
]
},

{
name:"Blockchain Summit",
location:"Hyderabad",
date:"2026-05-18",
category:"Technology",
participants:300,
image:"https://images.unsplash.com/photo-1639762681485-074b7f938ba0",
description:[
"Web3 and blockchain fundamentals.",
"Smart contract development.",
"Crypto and fintech insights.",
"Decentralized applications.",
"Future of blockchain."
]
},

{
name:"Data Science Workshop",
location:"Pune",
date:"2026-06-01",
category:"AI",
participants:200,
image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71",
description:[
"Data analysis using Python.",
"Pandas and NumPy training.",
"Visualization techniques.",
"Machine learning basics.",
"Hands-on datasets."
]
},

{
name:"Robotics Expo",
location:"Delhi",
date:"2026-06-12",
category:"Technology",
participants:350,
image:"https://images.unsplash.com/photo-1581092335397-9583eb92d232",
description:[
"Robotics demonstrations.",
"Automation technologies.",
"AI-powered robotics.",
"Industry applications.",
"Student projects showcase."
]
},

{
name:"Cloud Computing Conference",
location:"Mumbai",
date:"2026-06-20",
category:"Technology",
participants:280,
image:"https://images.unsplash.com/photo-1451187580459-43490279c0fa",
description:[
"AWS and Azure training.",
"Cloud architecture design.",
"Deployment pipelines.",
"Scalability strategies.",
"Industry insights."
]
},

{
name:"Gaming Development Meetup",
location:"Bangalore",
date:"2026-07-05",
category:"Technology",
participants:150,
image:"https://images.unsplash.com/photo-1511512578047-dfb367046420",
description:[
"Game engine basics.",
"Unity development.",
"Game design concepts.",
"Interactive sessions.",
"Live coding demos."
]
},

{
name:"Digital Marketing Summit",
location:"Ahmedabad",
date:"2026-07-12",
category:"Marketing",
participants:220,
image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f",
description:[
"SEO strategies.",
"Social media marketing.",
"Brand building.",
"Content strategy.",
"Analytics tools."
]
},

{
name:"IoT Conference",
location:"Chennai",
date:"2026-07-20",
category:"Technology",
participants:190,
image:"https://images.unsplash.com/photo-1518770660439-4636190af475",
description:[
"IoT device integration.",
"Smart systems.",
"Embedded programming.",
"Real-time monitoring.",
"Industry use cases."
]
},

{
name:"AR/VR Expo",
location:"Hyderabad",
date:"2026-08-01",
category:"Technology",
participants:240,
image:"https://images.unsplash.com/photo-1593508512255-86ab42a8e620",
description:[
"Virtual reality demos.",
"AR applications.",
"Immersive design.",
"Gaming and VR.",
"Future tech insights."
]
},

{
name:"Entrepreneurship Workshop",
location:"Mumbai",
date:"2026-08-10",
category:"Startup",
participants:170,
image:"https://images.unsplash.com/photo-1551836022-d5d88e9218df",
description:[
"Business model creation.",
"Funding strategies.",
"Startup scaling.",
"Mentorship sessions.",
"Networking events."
]
},

{
name:"Python Bootcamp",
location:"Delhi",
date:"2026-08-18",
category:"Technology",
participants:260,
image:"https://images.unsplash.com/photo-1526378722484-bd91ca387e72",
description:[
"Python basics to advanced.",
"Data structures.",
"Automation scripts.",
"Projects and practice.",
"Career guidance."
]
},

{
name:"Hackathon 2026",
location:"Bangalore",
date:"2026-09-01",
category:"Technology",
participants:400,
image:"https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
description:[
"24-hour coding challenge.",
"Team collaboration.",
"Problem solving.",
"Mentorship support.",
"Prizes and recognition."
]
},

{
name:"Finance & FinTech Summit",
location:"Pune",
date:"2026-09-10",
category:"Finance",
participants:210,
image:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
description:[
"FinTech innovations.",
"Digital payments.",
"Investment strategies.",
"Blockchain finance.",
"Industry insights."
]
},

{
name:"Photography Workshop",
location:"Goa",
date:"2026-09-18",
category:"Design",
participants:120,
image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
description:[
"Camera basics.",
"Lighting techniques.",
"Photo editing.",
"Outdoor shoots.",
"Portfolio building."
]
},

{
name:"Public Speaking Seminar",
location:"Ahmedabad",
date:"2026-09-25",
category:"Personal Development",
participants:140,
image:"https://images.unsplash.com/photo-1475721027785-f74eccf877e2",
description:[
"Confidence building.",
"Speech structuring.",
"Body language.",
"Stage presence.",
"Practice sessions."
]
},

{
name:"AI Ethics Panel",
location:"Delhi",
date:"2026-10-05",
category:"AI",
participants:180,
image:"https://images.unsplash.com/photo-1535223289827-42f1e9919769",
description:[
"Ethical AI discussions.",
"Bias in algorithms.",
"Regulations.",
"Future concerns.",
"Expert panel talks."
]
},

{
name:"Green Tech Summit",
location:"Chennai",
date:"2026-10-15",
category:"Environment",
participants:200,
image:"https://images.unsplash.com/photo-1509395176047-4a66953fd231",
description:[
"Sustainable technologies.",
"Renewable energy.",
"Climate solutions.",
"Green startups.",
"Innovation showcase."
]
}

];


/* LOCATION FILTER */

$scope.selectedLocation = "";
$scope.selectedCategory = "";

$scope.filteredEvents = function(){

return $scope.events.filter(function(e){

let locationMatch = !$scope.selectedLocation || e.location === $scope.selectedLocation;
let categoryMatch = !$scope.selectedCategory || e.category === $scope.selectedCategory;

return locationMatch && categoryMatch;

});

};


/* USER REGISTRATIONS */

$scope.registrations =
JSON.parse(localStorage.getItem("registrations")) || [];


/* MODAL POPUP */

$scope.openEvent = function(event){

document.getElementById("eventModal").style.display = "flex";

document.getElementById("modalTitle").innerText = event.name;
document.getElementById("modalLocation").innerText = event.location;
document.getElementById("modalDate").innerText = event.date;
document.getElementById("modalImage").src = event.image;
document.getElementById("modalParticipants").innerText = event.participants;

/* FULL DESCRIPTION LIST */
let descHTML = "<ul>";
event.description.forEach(function(point){
descHTML += "<li>" + point + "</li>";
});
descHTML += "</ul>";

document.getElementById("modalDescription").innerHTML = descHTML;

document.getElementById("registerBtn").onclick = function(){
$scope.registerEvent(event);
};

};


/* CLOSE MODAL */

window.closeEvent = function(){
document.getElementById("eventModal").style.display = "none";
};


/* REGISTER EVENT */

$scope.registerEvent = function(event){

$scope.registrations.push(event);

localStorage.setItem("registrations", JSON.stringify($scope.registrations));

let key = event.name + "_count";
let count = parseInt(localStorage.getItem(key)) || event.participants || 100;
count++;

localStorage.setItem(key, count);

alert("Thank you for registering!");

};


/* UPCOMING / PAST EVENTS */

$scope.today = new Date();

$scope.isUpcoming = function(event){
return new Date(event.date) >= $scope.today;
};

$scope.isPast = function(event){
return new Date(event.date) < $scope.today;
};

});


/* ===========================
   ACCOUNT CONTROLLER
=========================== */

app.controller("accountController", function($scope){

/* USER */

let storedUser = JSON.parse(localStorage.getItem("user"));

$scope.user = storedUser || {
name: "Guest",
email: "Not Signed In"
};


/* LOAD REGISTRATIONS */
$scope.today = new Date();

$scope.getRegistrations = function(){
return JSON.parse(localStorage.getItem("registrations")) || [];
};

$scope.upcomingEvents = function(){
return $scope.getRegistrations().filter(function(event){
return new Date(event.date) >= $scope.today;
});
};

$scope.pastEvents = function(){
return $scope.getRegistrations().filter(function(event){
return new Date(event.date) < $scope.today;
});
};
$scope.getParticipants = function(eventName){

let key = eventName + "_count";

let count = parseInt(localStorage.getItem(key)) || 100;

return count;

};
$scope.toggleEvent = function(selectedEvent){

$scope.events.forEach(function(event){
event.showDetails = false;
});

selectedEvent.showDetails = !selectedEvent.showDetails;

};

});