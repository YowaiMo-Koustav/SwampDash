import * as THREE from 'three';
import { CONFIG } from './config.js';

export class Player {
    constructor(scene) {
        this.scene = scene;
        this.mesh = new THREE.Group();
        this.velocity = new THREE.Vector3(0, 0, 0);
        this.isGrounded = true;
        
        this.isAttacking = false;
        this.lastAttackTime = 0;
        this.tongue = null;
        this.hasShield = false;
        this.shieldMesh = null;
        
        this.input = { forward: 0, turn: 0 };
        
        this.init();
    }

    init() {
        // ... (mesh setup as before)
        const bodyGeom = new THREE.SphereGeometry(0.5, 16, 16);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x44aa44 });
        const body = new THREE.Mesh(bodyGeom, bodyMat);
        body.scale.set(1.2, 0.8, 1);
        this.mesh.add(body);

        const headGeom = new THREE.SphereGeometry(0.4, 16, 16);
        const headMat = new THREE.MeshStandardMaterial({ color: 0x44aa44 });
        const head = new THREE.Mesh(headGeom, headMat);
        head.position.set(0, 0.3, -0.4);
        this.mesh.add(head);

        const eyeGeom = new THREE.SphereGeometry(0.1, 8, 8);
        const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
        leftEye.position.set(-0.2, 0.5, -0.6);
        this.mesh.add(leftEye);

        const rightEye = leftEye.clone();
        rightEye.position.set(0.2, 0.5, -0.6);
        this.mesh.add(rightEye);

        const pupilGeom = new THREE.SphereGeometry(0.05, 8, 8);
        const pupilMat = new THREE.MeshStandardMaterial({ color: 0x000000 });
        const leftPupil = new THREE.Mesh(pupilGeom, pupilMat);
        leftPupil.position.set(-0.2, 0.5, -0.7);
        this.mesh.add(leftPupil);

        const rightPupil = leftPupil.clone();
        rightPupil.position.set(0.2, 0.5, -0.7);
        this.mesh.add(rightPupil);

        const tongueGeom = new THREE.CylinderGeometry(0.05, 0.05, CONFIG.player.attackRange, 8);
        const tongueMat = new THREE.MeshStandardMaterial({ color: 0xff4444 });
        this.tongue = new THREE.Mesh(tongueGeom, tongueMat);
        this.tongue.rotation.x = Math.PI / 2;
        this.tongue.position.set(0, 0.3, -CONFIG.player.attackRange / 2 - 0.5);
        this.tongue.visible = false;
        this.mesh.add(this.tongue);

        const shieldGeom = new THREE.SphereGeometry(0.8, 16, 16);
        const shieldMat = new THREE.MeshStandardMaterial({ color: 0x00ff00, transparent: true, opacity: 0.3, wireframe: true });
        this.shieldMesh = new THREE.Mesh(shieldGeom, shieldMat);
        this.shieldMesh.visible = false;
        this.mesh.add(this.shieldMesh);

        this.mesh.position.set(CONFIG.player.startX, CONFIG.player.startY, CONFIG.player.startZ);
        this.scene.add(this.mesh);

        // Input
        window.addEventListener('keydown', (e) => this.handleInput(e.code, true));
        window.addEventListener('keyup', (e) => this.handleInput(e.code, false));
    }

    handleInput(code, isDown) {
        const value = isDown ? 1 : 0;
        switch (code) {
            case 'KeyW':
            case 'ArrowUp':
                this.input.forward = value;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.input.forward = -value;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.input.turn = value;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.input.turn = -value;
                break;
            case 'Space':
                if(isDown) this.jump();
                break;
            case 'KeyF':
                if(isDown) this.attack();
                break;
        }
    }

    jump() {
        if (this.isGrounded) {
            this.velocity.y = CONFIG.player.jumpForce;
            this.isGrounded = false;
        }
    }

    attack() {
        const now = Date.now();
        if (now - this.lastAttackTime > CONFIG.player.attackCooldown) {
            this.isAttacking = true;
            this.lastAttackTime = now;
            this.tongue.visible = true;

            setTimeout(() => {
                this.isAttacking = false;
                this.tongue.visible = false;
            }, CONFIG.player.attackDuration);
        }
    }

    setShield(active) {
        this.hasShield = active;
        this.shieldMesh.visible = active;
    }

    update(delta) {
        // Movement
        const moveSpeed = 5 * delta;
        const turnSpeed = 3 * delta;

        this.mesh.rotation.y += this.input.turn * turnSpeed;
        this.mesh.translateZ(-this.input.forward * moveSpeed);

        // Gravity
        if (!this.isGrounded) {
            this.velocity.y += CONFIG.world.gravity;
            this.mesh.position.y += this.velocity.y;

            if (this.mesh.position.y <= CONFIG.player.startY) {
                this.mesh.position.y = CONFIG.player.startY;
                this.velocity.y = 0;
                this.isGrounded = true;
                // Bounce effect
                this.mesh.scale.y = 0.8;
            }
        }
        
        // Bounce recovery
        if(this.mesh.scale.y < 1) {
            this.mesh.scale.y += delta * 1.5;
        } else {
            this.mesh.scale.y = 1;
        }

        if (this.hasShield) {
            this.shieldMesh.rotation.y += 0.02;
        }
    }
}

