document.addEventListener("DOMContentLoaded", function() {
  // =============================================
  // 1. SCROLL ANIMATIONS
  // =============================================
  const animateElements = document.querySelectorAll(
    ".animate-on-scroll, .fade-in, .slide-in-left, .slide-in-right"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  animateElements.forEach((el) => observer.observe(el));

  // =============================================
  // 2. SCROLL-TO-TOP BUTTON
  // =============================================
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.pageYOffset > 300 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =============================================
  // 3. PACKAGE BOOKING CONFIRMATIONS
  // =============================================
  const packageBookButtons = document.querySelectorAll('.package-card .book-btn');
  packageBookButtons.forEach(button => {
    button.addEventListener("click", function(e) {
      e.preventDefault();
      showConfirmation(
        "Congratulations! Your offer package has been booked.",
        "success"
      );
      
      // Optional: Redirect to WhatsApp with package info
      redirectToWhatsApp(this);
    });
  });


const sendMessage = document.querySelectorAll('.submit-btn');
  sendMessage.forEach(button => {
    button.addEventListener("click", function(e) {
      e.preventDefault();
      showConfirmation(
        "Message sent to WhatsApp",
        "success"
      );
      
      // Optional: Redirect to WhatsApp with package info
      redirectToWhatsApp(this);
    });
  });
 
  

//   // =============================================
//   // HELPER FUNCTIONS
//   // =============================================
  

  function showConfirmation(message, type = "success") {
    // Create modal if it doesn't exist
    let modal = document.getElementById("confirmation-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "confirmation-modal";
      modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 0 20px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 80%;
        text-align: center;
        display: none;
      `;
      modal.innerHTML = `
        <p style="margin-bottom: 20px; font-size: 18px;"></p>
        <button style="
          background: #28a745;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
        ">OK</button>
      `;
      document.body.appendChild(modal);
      
      modal.querySelector("button").addEventListener("click", () => {
        modal.style.display = "none";
      });
    }

    // Style based on type
    const colors = {
      success: "#28a745",
      info: "#17a2b8",
      error: "#dc3545"
    };
    
    modal.querySelector("p").textContent = message;
    modal.querySelector("button").style.background = colors[type] || colors.success;
    modal.style.display = "block";
  }
  
  function redirectToWhatsApp(button) {
    const packageCard = button.closest(".package-card");
    if (packageCard) {
      const packageName = packageCard.querySelector("h4").textContent;
      const whatsappUrl = `https://wa.me/919876543210?text=Hi%20Southern%20Cabz,%20I%20want%20to%20book%20the%20${encodeURIComponent(packageName)}%20package.`;
      window.open(whatsappUrl, "_blank");
    }
  }
});


document.addEventListener("DOMContentLoaded", function() {
  // Customize Now Button
  const customiseBtn = document.querySelector('.customize-btn');
  if (customiseBtn) {
    customiseBtn.addEventListener("click", function(e) {
      e.preventDefault();
      
      // Get the form element
      const form = this.closest('form');
      
      // Check required fields
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const days = form.querySelector('#days').value.trim();
      const destination = form.querySelector('#destination').value.trim();
      
      if (!name || !email || !phone || !days || !destination) {
        alert("Please fill all required fields!");
        return; // Stop if any field is empty
      }
      
      // Only show success if all fields are filled
      alert("Congrats! Your custom package is booked. We will connect soon via WhatsApp or call.");
    });
  }

  // Book Now Button
  const bookNowBtn = document.querySelector('.book-now-btn');
  if (bookNowBtn) {
    bookNowBtn.addEventListener("click", function(e) {
      e.preventDefault();
      
      // Get the form element
      const form = this.closest('form');
      
      // Check required fields
      const name = form.querySelector('#cname').value.trim();
      const email = form.querySelector('#cemail').value.trim();
      const phone = form.querySelector('#cphone').value.trim();
      const package = form.querySelector('#package').value;
      
      if (!name || !email || !phone || !package) {
        alert("Please fill all required fields!");
        return; // Stop if any field is empty
      }
      
      // Only show success if all fields are filled
      alert("Congratulations! Your package has been booked.");
    });
  }
});