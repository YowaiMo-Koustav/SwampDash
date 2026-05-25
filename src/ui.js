export class UI {
    constructor() {
        this.scoreElement = null;
        this.shieldElement = null;
        this.init();
    }

    init() {
        const hud = document.createElement('div');
        hud.id = 'hud';
        
        this.scoreElement = document.createElement('div');
        this.scoreElement.id = 'score';
        this.scoreElement.innerHTML = 'Score: 0';
        hud.appendChild(this.scoreElement);

        this.shieldElement = document.createElement('div');
        this.shieldElement.id = 'shield-status';
        this.shieldElement.innerHTML = 'Shield: Inactive';
        hud.appendChild(this.shieldElement);

        const controls = document.createElement('div');
        controls.id = 'controls';
        controls.innerHTML = 'Move: WASD/Arrows | Jump: SPACE | Attack: F | Pause: P';
        hud.appendChild(controls);

        document.body.appendChild(hud);
    }

    updateScore(score) {
        this.scoreElement.innerText = `Score: ${Math.floor(score)}`;
    }

    updateShield(active) {
        this.shieldElement.innerText = `Shield: ${active ? 'Active' : 'Inactive'}`;
        this.shieldElement.style.color = active ? '#00ff00' : '#ff0000';
    }

    showStartScreen(onStart) {
        const overlay = this.createOverlay('start-screen');
        
        const title = document.createElement('h1');
        title.innerText = 'Tode the Frog: Swamp Survival';
        overlay.appendChild(title);

        const objective = document.createElement('p');
        objective.innerText = 'Survive the swamp, collect fireflies, and defeat your enemies!';
        overlay.appendChild(objective);

        const controls = document.createElement('div');
        controls.classList.add('controls-list');
        controls.innerHTML = `
            <p><strong>Move:</strong> WASD or Arrow Keys</p>
            <p><strong>Jump:</strong> Space</p>
            <p><strong>Attack:</strong> F</p>
            <p><strong>Pause:</strong> P</p>
        `;
        overlay.appendChild(controls);

        const startBtn = document.createElement('button');
        startBtn.innerText = 'START GAME';
        startBtn.onclick = () => {
            this.removeOverlay('start-screen');
            onStart();
        };
        overlay.appendChild(startBtn);

        document.body.appendChild(overlay);
    }
    
    showCountdown(seconds, onComplete) {
        let count = seconds;
        const overlay = this.createOverlay('countdown-overlay');
        const countdownEl = document.createElement('div');
        countdownEl.id = 'countdown';
        overlay.appendChild(countdownEl);
        document.body.appendChild(overlay);

        const interval = setInterval(() => {
            countdownEl.innerText = count;
            count--;
            if (count < 0) {
                clearInterval(interval);
                this.removeOverlay('countdown-overlay');
                onComplete();
            }
        }, 1000);
    }

    showPauseScreen(isPaused) {
        if (isPaused) {
            const overlay = this.createOverlay('pause-screen');
            const title = document.createElement('h1');
            title.innerText = 'PAUSED';
            overlay.appendChild(title);
            document.body.appendChild(overlay);
        } else {
            this.removeOverlay('pause-screen');
        }
    }

    showGameOver(finalScore, onRestart) {
        const overlay = this.createOverlay('game-over-screen');
        
        const title = document.createElement('h1');
        title.innerText = 'GAME OVER';
        overlay.appendChild(title);

        const scoreText = document.createElement('p');
        scoreText.innerText = `Final Score: ${Math.floor(finalScore)}`;
        overlay.appendChild(scoreText);

        const restartBtn = document.createElement('button');
        restartBtn.innerText = 'RESTART';
        restartBtn.onclick = onRestart;
        overlay.appendChild(restartBtn);

        document.body.appendChild(overlay);
    }
    
    createOverlay(id) {
        const overlay = document.createElement('div');
        overlay.id = id;
        overlay.classList.add('overlay');
        return overlay;
    }

    removeOverlay(id) {
        const overlay = document.getElementById(id);
        if (overlay) {
            overlay.remove();
        }
    }
}
