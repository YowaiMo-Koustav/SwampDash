import * as THREE from 'three';
import { CONFIG } from './config.js';
import { World } from './scene.js';
import { Player } from './player.js';
import { ObstacleManager } from './obstacles.js';
import { UI } from './ui.js';
import { CollectibleManager } from './collectibles.js';
import { CameraController } from './camera.js';

class Game {
    constructor() {
        this.container = document.getElementById('game-container');
        this.clock = new THREE.Clock();
        this.score = 0;
        this.survivalTimer = 0;

        this.state = 'boot';
        this.init();
    }

    init() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(CONFIG.colors.background);
        this.scene.fog = new THREE.Fog(CONFIG.colors.fog, 15, 70);

        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(CONFIG.camera.fov, aspect, CONFIG.camera.near, CONFIG.camera.far);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        const ambientLight = new THREE.AmbientLight(CONFIG.colors.light, 0.6);
        this.scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
        directionalLight.position.set(15, 25, 20);
        directionalLight.castShadow = true;
        this.scene.add(directionalLight);

        this.world = new World(this.scene);
        this.player = new Player(this.scene);
        this.cameraController = new CameraController(this.camera, this.player);
        this.obstacleManager = new ObstacleManager(this.scene);
        this.collectibleManager = new CollectibleManager(this.scene, this.world.props);
        
        this.ui = new UI();

        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyP') {
                if (this.state === 'playing') this.setState('paused');
                else if (this.state === 'paused') {
                    this.ui.showPauseScreen(false);
                    this.setState('playing');
                }
            }
        });
        
        this.setState('menu');
        this.animate();
    }
    
    setState(newState) {
        this.state = newState;
        switch (newState) {
            case 'menu':
                this.ui.showStartScreen(() => this.setState('countdown'));
                break;
            case 'countdown':
                this.ui.showCountdown(3, () => this.setState('playing'));
                break;
            case 'playing':
                this.clock.start();
                break;
            case 'paused':
                this.clock.stop();
                this.ui.showPauseScreen(true);
                break;
            case 'gameover':
                this.clock.stop();
                this.ui.showGameOver(this.score, () => location.reload());
                break;
        }
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    gameOver() {
        if (this.state !== 'playing') return;
        
        if (this.player.hasShield) {
            this.player.setShield(false);
            this.ui.updateShield(false);
            return;
        }

        this.setState('gameover');
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock.getDelta();
        
        if (this.state === 'playing') {
            this.player.update(delta);
            this.obstacleManager.update(delta, this.player, (obstacle) => {
                if (this.player.isAttacking && obstacle.userData.isEnemy) {
                    const dist = this.player.mesh.position.distanceTo(obstacle.position);
                    if (dist < CONFIG.player.attackRange) {
                        this.obstacleManager.removeObstacle(obstacle);
                        this.score += CONFIG.scoring.enemyDefeatPoints;
                        this.ui.updateScore(this.score);
                        return;
                    }
                }
                this.gameOver();
            });
            this.collectibleManager.update(delta, this.player, (item) => {
                if (item.userData.type === 'firefly') {
                    this.score += CONFIG.scoring.fireflyPoints;
                    this.ui.updateScore(this.score);
                } else if (item.userData.type === 'shield') {
                    this.player.setShield(true);
                    this.ui.updateShield(true);
                }
            });
        }
        
        this.cameraController.update();
        this.renderer.render(this.scene, this.camera);
    }
}

new Game();
