import * as THREE from 'three';

export class CameraController {
    constructor(camera, player) {
        this.camera = camera;
        this.player = player;
        
        this.offset = new THREE.Vector3(0, 8, 12);
        this.lookAtTarget = new THREE.Vector3();
    }

    update() {
        if (!this.player) return;

        const desiredPosition = this.player.mesh.position.clone().add(this.offset);
        this.camera.position.lerp(desiredPosition, 0.05);

        this.lookAtTarget.lerp(this.player.mesh.position, 0.1);
        this.camera.lookAt(this.lookAtTarget);
    }
}
