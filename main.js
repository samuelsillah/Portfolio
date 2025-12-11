const form = document.getElementById("contactForm");
const popup = document.getElementById("popupMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbz8OJmUrlvN124SzYNP3IysHESwIEt_vi2uvVc3ynls_SO4PHDTWydWVGdNJRMyDcBE/exec", {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (res.ok) {
      popup.innerText = "✅ Message sent successfully!";
      popup.classList.add("show");
      form.reset();

      setTimeout(() => {
        popup.classList.remove("show");
      }, 3000);
    } else {
      throw new Error("Failed to send");
    }
  } catch (err) {
    popup.innerText = "❌ Error sending message!";
    popup.classList.add("show");
    setTimeout(() => {
      popup.classList.remove("show");
    }, 3000);
  }
});
