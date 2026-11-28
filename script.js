
// Website welcome message

window.addEventListener("load", function () {
    console.log("Welcome to Joston Joseph Joy's Website!");
});

// Contact form functionality

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (name.trim() === "" ||
            email.trim() === "" ||
            message.trim() === "") {

            alert("Please fill in all the fields.");
            return;
        }

        alert("Thank you, " + name +
              "! Your message has been validated.");

        contactForm.reset();

    });

}
