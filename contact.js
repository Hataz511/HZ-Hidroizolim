const sendBtn = document.getElementById('sendBtn');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const alertDiv = document.getElementById('alertMessage');

sendBtn.addEventListener('click', () => {
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  if(!emailValue) {
    alertDiv.innerHTML = '<div class="alert alert-danger">Ju lutem shkruani një email të vlefshëm!</div>';
    return;
  }

  // Krijo link mailto me email dhe body
  const mailtoLink = `mailto:${emailValue}?subject=Mesazh nga faqja Zeka Hidroizolim&body=${encodeURIComponent(messageValue)}`;
  window.location.href = mailtoLink;

  alertDiv.innerHTML = '<div class="alert alert-success">Po hapet emaili i klientit...</div>';
});



const form = document.getElementById('contactForm');
const alertMessage = document.getElementById('alertMessage');

form.addEventListener('submit', function(e) {
e.preventDefault(); // parandalon rifreskimin e faqes

// Merr vlerat
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const message = document.getElementById('message').value;

// Validim i thjeshtë
if(name && email && message){
alertMessage.innerHTML = '<div class="alert alert-success" role="alert">Faleminderit! Mesazhi juaj u dërgua me sukses.</div>';
form.reset();
} else {
alertMessage.innerHTML = '<div class="alert alert-danger" role="alert">Ju lutem plotësoni të gjitha fushat.</div>';
}
});