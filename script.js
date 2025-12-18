const character = document.getElementById("character");
const obstacle = document.getElementById("obstacle");

let jumping = false;

document.addEventListener("keydown", function () {
    if (!jumping) {
        jumping = true;
        character.classList.add("jump");
        character.style.bottom = "150px";

        setTimeout(() => {
            character.style.bottom = "0";
            character.classList.remove("jump");
            jumping = false;
        }, 500);
    }
});


setInterval(() => {
    const charRect = character.getBoundingClientRect();
    const obsRect = obstacle.getBoundingClientRect();

    if (
        obsRect.left < charRect.right &&
        obsRect.right > charRect.left &&
        obsRect.top < charRect.bottom &&
        obsRect.bottom > charRect.top
    ) {
        alert("ゲームオーバー！");
        location.reload();
    }
}, 10);