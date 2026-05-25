import * as THREE from 'three';
import { CONFIG } from './config.js';

export class World {
    constructor(scene) {
        this.scene = scene;
        this.props = [];
        this.init();
    }

    init() {
        this.createGround();
    }

    createGround() {
        const groundSize = 40;
        const geometry = new THREE.PlaneGeometry(groundSize, groundSize);
        const material = new THREE.MeshStandardMaterial({ color: CONFIG.colors.ground, side: THREE.DoubleSide });
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        this.scene.add(ground);

        this.addProps(groundSize);
    }

    addProps(groundSize) {
        const propCount = 50;
        for (let i = 0; i < propCount; i++) {
            const type = Math.random();
            let mesh;
            const pos = new THREE.Vector3(
                (Math.random() - 0.5) * groundSize,
                0,
                (Math.random() - 0.5) * groundSize
            );

            if (type > 0.8) { // Tree
                const height = Math.random() * 4 + 2;
                const trunkGeom = new THREE.CylinderGeometry(0.2, 0.2, height, 8);
                const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
                const trunk = new THREE.Mesh(trunkGeom, trunkMat);
                
                const canopyGeom = new THREE.IcosahedronGeometry(1.5, 0);
                const canopyMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32 });
                const canopy = new THREE.Mesh(canopyGeom, canopyMat);
                canopy.position.y = height;
                
                mesh = new THREE.Group();
                mesh.add(trunk);
                mesh.add(canopy);
                mesh.position.y = height / 2;
            } else if (type > 0.5) { // Rock
                const size = Math.random() * 1 + 0.5;
                const geom = new THREE.DodecahedronGeometry(size, 0);
                const mat = new THREE.MeshStandardMaterial({ color: 0x757575 });
                mesh = new THREE.Mesh(geom, mat);
                mesh.position.y = size / 2;
            } else { // Reed
                const height = Math.random() * 1.5 + 0.5;
                const geom = new THREE.CylinderGeometry(0.05, 0.05, height, 6);
                const mat = new THREE.MeshStandardMaterial({ color: 0x556B2F });
                mesh = new THREE.Mesh(geom, mat);
                mesh.position.y = height / 2;
            }
            
            if (pos.length() < 5) continue; // Keep center clear

            mesh.position.x = pos.x;
            mesh.position.z = pos.z;
            this.scene.add(mesh);
            this.props.push(mesh);
        }
    }

    update() {
        // No longer moves
    }
}
