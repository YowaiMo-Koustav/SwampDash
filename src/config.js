export const CONFIG = {
    camera: {
        fov: 75,
        near: 0.1,
        far: 1000,
    },
    colors: {
        background: 0x050a05,
        ground: 0x1a2e1a,
        light: 0x88ff88,
        fog: 0x050a05
    },
    world: {
        gravity: -0.015
    },
    player: {
        jumpForce: 0.4,
        startX: 0,
        startY: 0.5,
        startZ: 0,
        hitboxRadius: 0.6,
        attackRange: 4,
        attackCooldown: 400,
        attackDuration: 150,
        moveSpeed: 5,
        turnSpeed: 3
    },
    obstacles: {
        minSpawnTime: 2000,
        maxSpawnTime: 4000,
        types: ['log', 'rock', 'mosquito']
    },
    scoring: {
        survivalPointInterval: 1000,
        enemyDefeatPoints: 50,
        fireflyPoints: 20
    },
    collectibles: {
        minSpawnTime: 3000,
        maxSpawnTime: 6000,
    }
};
