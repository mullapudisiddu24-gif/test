 function openService(service){
alert("Welcome to " + service);
}

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    this.reset();
});