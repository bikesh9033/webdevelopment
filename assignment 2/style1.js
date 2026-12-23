
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");

document.getElementById("loginButton").onclick = function() {
    loginModal.showModal();
};

document.getElementById("closeButton").onclick = function() {
    loginModal.close();
};

loginForm.onsubmit = function() {
    document.getElementById("message").textContent = "Demo form submitted.";
};

loginModal.onclose = function() {
    loginForm.reset();
};
