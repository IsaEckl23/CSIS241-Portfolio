const title = document.querySelector("#title");
const count = document.querySelector("#count");
const message = document.querySelector("#message");
let remaining = 3;

function showTime() {
    title.textContent = statusDots(remaining);
    count.textContent = remaining;
    if (remaining === 1)
        message.textContent = "Almost time!";
    else if (remaining === 0)
        message.textContent = "Showtime!";
    else
        message.textContent = "Ready";
}

function tick() {
    if (remaining > 0) remaining--;
    showTime();
}

function resetTime() {
    remaining = 3;
    dots = "000";
    showTime();
}

function statusDots(count) {
    // ○ ●
    let dots = "●●●";
    for (let i = 3; i > count; i--) {
        dots = dots.slice(1);
        dots += "○";
        // pinto horse
    }
    return dots;
}

action1.addEventListener("click", tick);
action2.addEventListener("click", resetTime);
showTime();