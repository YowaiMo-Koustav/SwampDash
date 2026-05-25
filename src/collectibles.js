import * as THREE from 'three';
import { CONFIG } from './config.js';

export class CollectibleManager {
    constructor(scene, worldProps) {
        this.scene = scene;
        this.worldProps = worldProps;
        this.collectibles = [];
        this.lastSpawnTime = 0;
        this.nextSpawnTime = Math.random() * (CONFIG.collectibles.maxSpawnTime - CONFIG.collectibles.minSpawnTime) + CONFIG.collectibles.minSpawnTime;
    }

    spawn() {
        const type = Math.random() > 0.8 ? 'shield' : 'firefly';
        let mesh;

        const spawnPoint = this.getValidSpawnPoint();
        if (!spawnPoint) return;

        if (type === 'firefly') {
            const geom = new THREE.SphereGeometry(0.15, 8, 8);
            const mat = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0xffff00, emissiveIntensity: 2 });
            mesh = new THREE.Mesh(geom, mat);
            mesh.userData.type = 'firefly';
            mesh.userData.radius = 0.3;
        } else if (type === 'shield') {
            const geom = new THREE.PlaneGeometry(0.5, 0.5);
            const mat = new THREE.MeshStandardMaterial({ color: 0x00ff00, side: THREE.DoubleSide });
            mesh = new THREE.Mesh(geom, mat);
            mesh.userData.type = 'shield';
            mesh.userData.radius = 0.4;
        }

        if (mesh) {
            mesh.position.copy(spawnPoint);
            this.scene.add(mesh);
            this.collectibles.push(mesh);
        }
    }
    
    getValidSpawnPoint() {
        for (let i = 0; i < 30; i++) {
            const point = new THREE.Vector3(
                (Math.random() - 0.5) * 35,
                1 + Math.random() * 2,
                (Math.random() - 0.5) * 35
            );
            
            let valid = true;
            for(const prop of this.worldProps) {
                if(prop.position.distanceTo(point) < 2) {
                    valid = false;
                    break;
                }
            }

            if (valid) return point;
        }
        return null;
    }

    update(delta, player, onCollect) {
        this.lastSpawnTime += delta * 1000;
        if (this.lastSpawnTime > this.nextSpawnTime) {
            this.spawn();
            this.lastSpawnTime = 0;
            this.nextSpawnTime = Math.random() * (CONFIG.collectibles.maxSpawnTime - CONFIG.collectibles.minSpawnTime) + CONFIG.collectibles.minSpawnTime;
        }

        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const item = this.collectibles[i];
            item.rotation.y += 0.05;

            const distance = player.mesh.position.distanceTo(item.position);
            if (distance < CONFIG.player.hitboxRadius + item.userData.radius) {
                onCollect(item);
                this.removeCollectible(item);
            }
        }
    }

    removeCollectible(item) {
        const index = this.collectibles.indexOf(item);
        if (index > -1) {
            this.scene.remove(item);
            this.collectibles.splice(index, 1);
        }
    }
}
