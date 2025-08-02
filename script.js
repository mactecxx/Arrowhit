const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let angle = -Math.PI / 2;
let arrowLength = 60;
let isFired = false;
let arrowX = canvas.width / 2;
let arrowY = canvas.height - 50;
let velocity = 5;

let target = {
    x: 100,
    y: 100,
    width: 80,
    height: 30,
    direction: 1,
    speed: 2
};

let firedArrow = null;
let score = 0;

document.addEventListener("keydown", (e) => {
    if (!isFired) {
        if (e.key === "ArrowLeft") angle -= 0.1;
        if (e.key === "ArrowRight") angle += 0.1;
    }
    if (e.key === " ") {
        if (!isFired) {
            firedArrow = {
                x: arrowX,
                y: arrowY,
                dx: Math.cos(angle) * velocity,
                dy: Math.sin(angle) * velocity
            };
            isFired = true;
        }
    }
});

function drawArrow(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(arrowLength, 0);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
}

function drawTarget() {
    ctx.fillStyle = "red";
    ctx.fillRect(target.x, target.y, target.width, target.height);
}

function drawScore() {
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);
}

function updateTarget() {
    target.x += target.speed * target.direction;
    if (target.x <= 0 || target.x + target.width >= canvas.width) {
        target.direction *= -1;
    }
}

function checkCollision(arrow) {
    return (
        arrow.x > target.x &&
        arrow.x < target.x + target.width &&
        arrow.y > target.y &&
        arrow.y < target.y + target.height
    );
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTarget();
    drawScore();

    if (!isFired) {
        drawArrow(arrowX, arrowY, angle);
    } else {
        firedArrow.x += firedArrow.dx;
        firedArrow.y += firedArrow.dy;
        drawArrow(firedArrow.x, firedArrow.y, Math.atan2(firedArrow.dy, firedArrow.dx));

        if (checkCollision(firedArrow)) {
            score += 10;
            isFired = false;
        }

        if (
            firedArrow.x < 0 ||
            firedArrow.x > canvas.width ||
            firedArrow.y < 0 ||
            firedArrow.y > canvas.height
        ) {
            isFired = false;
        }
    }

    updateTarget();
    requestAnimationFrame(gameLoop);
}

gameLoop();