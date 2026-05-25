import * as THREE from 'three';
import { CONFIG } from './config.js';

export class ObstacleManager {
    constructor(scene) {
        this.scene = scene;
        this.obstacles = [];
        this.lastSpawnTime = 0;
        this.nextSpawnTime = Math.random() * (CONFIG.obstacles.maxSpawnTime - CONFIG.obstacles.minSpawnTime) + CONFIG.obstacles.minSpawnTime;
    }

    spawn() {
        const type = CONFIG.obstacles.types[Math.floor(Math.random() * CONFIG.obstacles.types.length)];
        let mesh;

        const spawnPoint = new THREE.Vector3(
            (Math.random() - 0.5) * 38,
            0,
            (Math.random() - 0.5) * 38
        );

        if (type === 'log') {
            const geom = new THREE.CylinderGeometry(0.3, 0.3, 2, 8);
            const mat = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
            mesh = new THREE.Mesh(geom, mat);
            mesh.rotation.z = Math.PI / 2;
            mesh.position.set(spawnPoint.x, 0.3, spawnPoint.z);
            mesh.userData.radius = 1;
        } else if (type === 'rock') {
            const geom = new THREE.DodecahedronGeometry(0.5, 0);
            const mat = new THREE.MeshStandardMaterial({ color: 0x757575 });
            mesh = new THREE.Mesh(geom, mat);
            mesh.position.set(spawnPoint.x, 0.4, spawnPoint.z);
            mesh.userData.radius = 0.5;
        } else if (type === 'mosquito') {
            const geom = new THREE.SphereGeometry(0.2, 8, 8);
            const mat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
            mesh = new THREE.Mesh(geom, mat);
            mesh.position.set(spawnPoint.x, 1.5 + Math.random() * 2, spawnPoint.z);
            mesh.userData.radius = 0.3;
            mesh.userData.isEnemy = true;
            mesh.userData.velocity = new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize().multiplyScalar(0.05);
        }

        if (mesh) {
            this.scene.add(mesh);
            this.obstacles.push(mesh);
        }
    }

    update(delta, player, onCollision) {
        this.lastSpawnTime += delta * 1000;
        if (this.lastSpawnTime > this.nextSpawnTime) {
            this.spawn();
            this.lastSpawnTime = 0;
            this.nextSpawnTime = Math.random() * (CONFIG.obstacles.maxSpawnTime - CONFIG.obstacles.minSpawnTime) + CONFIG.obstacles.minSpawnTime;
        }

        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];

            if(obstacle.userData.isEnemy) {
                obstacle.position.add(obstacle.userData.velocity);
                if(obstacle.position.x > 20 || obstacle.position.x < -20 || obstacle.position.z > 20 || obstacle.position.z < -20) {
                    obstacle.userData.velocity.negate();
                }
            }

            const distance = player.mesh.position.distanceTo(obstacle.position);
            if (distance < CONFIG.player.hitboxRadius + obstacle.userData.radius) {
                onCollision(obstacle);
            }
        }
    }

    removeObstacle(obstacle) {
        const index = this.obstacles.indexOf(obstacle);
        if (index > -1) {
            this.scene.remove(obstacle);
            this.obstacles.splice(index, 1);
        }
    }
}
