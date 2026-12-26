(function () {
    const canvas = document.getElementById("neural-bg");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const isMobile = width < 768;
        const count = isMobile
        ? 32
        : Math.min(55, Math.max(26, Math.floor((width * height) / 24000)));

        nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isMobile ? 0.5 : 0.4),
        vy: (Math.random() - 0.5) * (isMobile ? 0.5 : 0.4),
        r: Math.random() * 1.8 + (isMobile ? 1.5 : 1.1)
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        const isMobile = width < 768;
        const maxDist = isMobile ? 125 : 150;
        const dotAlpha = isMobile ? 0.72 : 0.55;
        const lineAlpha = isMobile ? 0.34 : 0.24;

        for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0
            ? `rgba(56, 189, 248, ${dotAlpha})`
            : `rgba(167, 139, 250, ${dotAlpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);

            if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / maxDist) * lineAlpha})`;
            ctx.lineWidth = isMobile ? 1.1 : 1;
            ctx.stroke();
            }
        }
        }

        requestAnimationFrame(draw);
    }

    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
        if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        resize();
        }
    });

    resize();
    draw();
})();