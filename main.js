const form = document.getElementById("contactForm");
const popup = document.getElementById("popupMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent default form submission

  // Collect form data and trim whitespace
  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  // Basic validation
  if (!data.name || !data.email || !data.message) {
    showPopup("⚠️ Please fill in all fields!", false);
    return;
  }

  try {
    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbxgLo00he0BdLdnC0SW6bC9F4o91I9g1T4wS9qup0NrTwtKSZGDjw0G-Mv_i5qxDoO5/exec",
      {
        method: "POST",
        body: JSON.stringify(data)
      }
    );

    const result = await res.json();

    if (result.status === "success") {
      //  Correct success message
      showPopup(" Message sent successfully!", true); 
      form.reset(); // this actually clears all fields
    } else {
      throw new Error(result.message || "Failed to send");
    }
  } catch (err) {
    // ❌ Correct error message
    showPopup(" Error sending message!", false);
    console.error("Contact form error:", err);
  }
});

// Helper function to show popup
function showPopup(message, success = true) {
  popup.innerText = message;
  popup.classList.add("show");

  // Optional: color based on success/failure
  popup.style.color = success ? "#4BB543" : "#FF4C4C";

  // Remove popup after 3 seconds
  setTimeout(() => {
    popup.classList.remove("show");
    popup.style.color = "#fff"; // reset color
  }, 3000);
}
