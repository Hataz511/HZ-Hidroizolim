

const chatIcon = document.getElementById('chatIcon');
const chatModal = document.getElementById('chatModal');

chatIcon.addEventListener('click', () => {
  if(chatModal.style.display === "none") {
    chatModal.style.display = "flex";
  } else {
    chatModal.style.display = "none";
  }
});

// funksionalitet i chat-it mbetet i njëjtë
const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

const faq = {
    "1": "Hidroizolimi është procesi i mbrojtjes së ndërtesës nga lagështia dhe ujërat.",
    "2": "Gabimet më të zakonshme: material i dobët, pastrim i pamjaftueshëm, tharje e shkelur.",
    "3": "Kontrollo periodikisht dhe riparo çarjet sa më shpejt.",
    "4": "Kontrollohet çdo 1-2 vjet dhe pas reshjeve të dendura.",
    "5": "Ofron hidroizolim tarracash, çative, bodrumeve.",
    "6": "Materialet më të mira: membrana bituminoze, polimerike dhe solucione të përforcuara.",
    "7": "Zgjat 10-20 vjet varësisht materialit dhe mirëmbajtjes.",
    "8": "Pas reshjeve të dendura, kontrollo rrjedhjet dhe mbuloni zonat e pambrojtura."
};

function addMessage(msg, sender){
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.innerText = msg;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

sendBtn.addEventListener('click', () => {
    const input = userInput.value.trim();
    if(input === "") return;
    addMessage(input, 'user');

    let answer = "Ju lutem shkruani numrin e pyetjes nga 1-8.";
    if(faq[input]){
        answer = faq[input];
    }
    addMessage(answer, 'bot');
    userInput.value = "";
});

userInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendBtn.click();
});
