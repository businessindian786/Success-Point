
/* =================================
   SUCCESS POINT
   SUPABASE + WHATSAPP
================================= */

// 1. SUPABASE CONFIGURATION

const SUPABASE_URL = "https://mndrfupbjlvalufmtifw.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rtpz_R-JAr62cV-DJjsm3Q_Nk9FhbW6";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// 2. CONTACT BUTTON

function contactUs() {
    const enquirySection = document.getElementById("enquiry");

    if (enquirySection) {
        enquirySection.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// 3. CUSTOMER ENQUIRY FORM

async function sendEnquiry(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const message = document.getElementById("customerMessage").value.trim();

    const whatsappNumber = "917639938702";

    // VALIDATION

    if (!name || !phone || !message) {
        alert("Please fill in all the details.");
        return;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) {
        alert("Please enter a valid mobile number.");
        return;
    }

    // SAVE ENQUIRY TO SUPABASE

    const { data, error } = await supabaseClient
        .from("enquiries")
        .insert([
            {
                name: name,
                phone: phone,
                service: null,
                message: message
            }
        ]);

    if (error) {
        console.error("Supabase Error:", error);

        alert(
            "Supabase Error: " +
            error.message
        );

        return;
    }

    // CREATE WHATSAPP MESSAGE

    const text = `New Enquiry from SUCCESS POINT

Name: ${name}

Phone: ${phone}

Service: ${message}`;

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(text);

    // OPEN WHATSAPP AFTER DATABASE SAVE

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    alert("Your enquiry has been saved successfully!");

    // RESET FORM

    event.target.reset();

}
