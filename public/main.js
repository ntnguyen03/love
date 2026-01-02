// Hiệu ứng trái tim rơi
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);

// Nút Không chạy khi di chuột vào
const btnNo = document.querySelector('.btn-no');
btnNo.addEventListener('mouseenter', function() {
    const container = document.querySelector('.container');
    const rect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    let x, y;
    do {
        x = Math.random() * (rect.width - btnRect.width);
        y = Math.random() * (rect.height - btnRect.height - 60) + 60;
    } while (Math.abs(x - btnRect.left) < 40 && Math.abs(y - btnRect.top) < 40);
    btnNo.style.position = 'absolute';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
});
// Đặt lại vị trí khi rời chuột khỏi container
    document.querySelector('.container').addEventListener('mouseleave', function() {
    btnNo.style.position = 'relative';
    btnNo.style.left = '';
    btnNo.style.top = '';
});

// Hiệu ứng chúc mừng khi bấm Đồng ý
const btnYes = document.querySelector('.btn-yes');
btnYes.addEventListener('click', function() {
    showConfetti();
    document.querySelector('.message').innerHTML = 'Yêu cậu nhiều lắm! 💘';
    document.querySelector('.buttons').style.display = 'none';
});

// Confetti đơn giản bằng canvas
function showConfetti() {
    const canvas = document.querySelector('.confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.add('active');
    let pieces = [];
    for (let i = 0; i < 120; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 8 + 4,
            c: `hsl(${Math.random()*360},80%,70%)`,
            s: Math.random() * 2 + 1,
            d: Math.random() * 2 * Math.PI
        });
    }
    let t = 0;
    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        for (let p of pieces) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, 2*Math.PI);
            ctx.fillStyle = p.c;
            ctx.fill();
            p.y += p.s + Math.sin(t/10 + p.d)*1.5;
            p.x += Math.sin(t/15 + p.d)*2;
            if (p.y > canvas.height) p.y = -10;
        }
        t++;
        if (t < 180) requestAnimationFrame(draw);
        else canvas.classList.remove('active');
    }
    draw();
}
