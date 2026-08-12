//Scroll to appointement section
function scrollToAppointment(){
    document.getElementById("appointment")
    .scrollIntoView({behavior: " smooth"});
}
//select doctor from doctor card 
function selectDoctor(doctorName){
    document.getElementById("doctor" ).value = doctorName;
    document.getElementById("appointment").scrollIntoView({behavior: "smoth"});
}
//Appointment form 
document.getElementById("appointmentForm").addEventListener("submit",function(event){
    event.preventDefault();
    let name = document.getElementById("name").value;
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    document.getElementById("message").innerHTML = "Appointment booked successfully!<br>"+
    "Patient : "+ name + "<br>"  +
    "Doctor : " + doctor + "<br>"+
    "Date : " + date + "<br>"+
    "Time : " + time ;
    document.getElementById("appointmentForm").reset();
});

