// Initialize EmailJS (already placed in HTML head)
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const confirmation = document.getElementById("confirmation");

  form?.addEventListener("submit", function (e) {
    e.preventDefault();

    // Disable submit button while sending
    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    // Send form via EmailJS
    emailjs
      .sendForm("service_w6qf3d9", "template_xrr4rz6", this)
      .then(
        function () {
          confirmation.textContent = "Thank you! Your booking request has been received.";
          confirmation.classList.remove("hidden");
          confirmation.style.color = "#046504";
          form.reset();
          submitButton.disabled = false;
          submitButton.textContent = "Submit";
        },
        function (error) {
          confirmation.textContent = "Oops! Failed to send. Please try again later.";
          confirmation.classList.remove("hidden");
          confirmation.style.color = "#cc0000";
          submitButton.disabled = false;
          submitButton.textContent = "Submit";
          console.error("EmailJS Error:", error);
        }
      );
  });
});
