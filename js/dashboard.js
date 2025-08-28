// import { auth } from "../config/firebase.js";
// import { onAuthStateChanged, signOut } 
//   from "https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js";

// // Check if logged in
// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     document.body.innerHTML += `<h2>Welcome, ${user.email}</h2>
//                                 <button id="logout">Logout</button>`;
//     document.getElementById("logout").addEventListener("click", () => {
//       signOut(auth).then(() => {
//         window.location.href = "./home.html";
//       });
//     });
//   } else {
//     window.location.href = "./home.html"; // not logged in, redirect
//   }
// });
const modal = document.getElementById("consultation-modal");
const startBtn = document.querySelector(".consultation-box .btn");
const cancelBtn = document.getElementById("cancel-btn");
const nextBtn = document.getElementById("next-btn");
const suggestedDoctorDiv = document.getElementById("suggested-doctor");

// Open popup
startBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Close popup
cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
  suggestedDoctorDiv.innerHTML = ""; // reset
});

// On Next → call AI API// On Next → call backend API (not OpenAI directly)
nextBtn.addEventListener("click", async () => {
  const notes = document.getElementById("consultation-text").value;
  suggestedDoctorDiv.innerHTML = "<p>Loading...</p>";

  if (!notes.trim()) {
    alert("Please describe your health issue!");
    return;
  }

  try {
    // Call your Node.js backend instead of OpenAI directly
    const res = await fetch("http://localhost:5000/consult", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ notes }),
    });

    const data = await res.json();
    console.log("API Response:", data);

    let content = data.reply;
    let doctors = [];

    try {
      doctors = JSON.parse(content);
    } catch (err) {
      suggestedDoctorDiv.innerHTML = "<p>Invalid response format.</p>";
      return;
    }

    // Render doctors inside modal
    suggestedDoctorDiv.innerHTML = "<h3>Suggested Doctor(s):</h3>";
    doctors.forEach(doc => {
      const card = document.createElement("div");
      card.classList.add("doctor-card");

      card.innerHTML = `
        <img src="${doc.image}" alt="${doc.specialist}">
        <div class="doctor-details">
          <h3>${doc.specialist}</h3>
          <p><strong>Reason:</strong> ${doc.reason}</p>
          <p><strong>Description:</strong> ${doc.description}</p>
          <p><strong>Agent Prompt:</strong> ${doc.agentprompt}</p>
          <button class="btn start-consult">Start Consultation</button>
        </div>
      `;

      suggestedDoctorDiv.appendChild(card);

      card.querySelector(".start-consult").addEventListener("click", () => {
        alert("Consultation started with " + doc.specialist);
        modal.style.display = "none";
      });
    });

  } catch (error) {
    console.error(error);
    suggestedDoctorDiv.innerHTML = "<p style='color:red'>Error fetching doctors.</p>";
  }
});
