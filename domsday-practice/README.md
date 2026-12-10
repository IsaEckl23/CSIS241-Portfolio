# domsday-practice
CSIS241 Lab11
Starting feature: E

Starting html:
<!doctype html>
<html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Opening Night</title>
    </head>
    <body>
        <h1 id="title">Opening Night</h1>
        <button id="action1">Action 1</button>
        <button id="action2">Action 2</button>
        <p id="message">Ready</p>
        <p id="count">3</p>
        <script src="scripts.js"></script>
    </body>
</html>

Starting js:
const count = document.querySelector("#count");
const message = document.querySelector("#message");
let remaining = 3;
function showTime() {
    count.textContent = remaining;
    if (remaining === 0)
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
    showTime();
}
action1.addEventListener("click", tick);
action2.addEventListener("click", resetTime);
showTime();

## Browser Check
I tested both buttons in Chrome.
