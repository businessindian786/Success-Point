
/* =================================
   SUCCESS POINT
   JAVASCRIPT FUNCTIONS
================================= */

// CONTACT BUTTON

function contactUs() {

    const enquirySection = document.getElementById("enquiry");

    enquirySection.scrollIntoView({
        behavior: "smooth"
    });

}


// CUSTOMER ENQUIRY FORM

function sendEnquiry(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const message = document.getElementById("customerMessage").value.trim();

    // SUCCESS POINT WHATSAPP NUMBER

    const whatsappNumber = "917639938702";

    // VALIDATE FORM

    if (!name || !phone || !message) {

        alert("Please fill in all the details.");

        return;
    }

    // CREATE ENQUIRY MESSAGE

    const text = `New Enquiry from SUCCESS POINT

Name: ${name}

Phone: ${phone}

Service: ${message}`;

    // WHATSAPP URL

    const url = "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(text);

    // OPEN WHATSAPP

    window.open(url, "_blank", "noopener,noreferrer");

}
