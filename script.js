function showPage(page){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(page).classList.add("active");
}

function toggleMenu(){
document.getElementById("iconMenu").classList.toggle("show");
}

/* SHOW REGISTRATION FORM */
function showForm(){
let form=document.getElementById("registrationForm");
if(form) form.style.display="block";
}

/* MEMBERSHIP MESSAGE */
function submitMembership(){
let msg=document.getElementById("membershipMsg");
if(msg) msg.innerHTML="Membership Successfully Submitted";
}
