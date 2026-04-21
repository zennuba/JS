const btns = document.querySelectorAll(".stage .btn");

const nextStage = (e) => {
    console.log(e.target.textContent)
}

for(const btn of btns) {
    btn.addEventListener("click", nextStage)
}