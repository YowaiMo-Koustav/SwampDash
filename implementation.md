# Tode the Frog: Swamp Dash — AI Agent Implementation Plan

## Overview
This plan is designed for a fast Discord challenge submission based on JetBrains Academy’s *Build a Game with an AI Agent* course. The course flow covers planning, building a 3D scene, adding movement and attacks, spawning enemies, scoring, game states, and difficulty progression, while the Discord challenge specifically asks for a customized version with visible additions such as new enemies, power-ups, or different visuals.[cite:10][cite:2][cite:13]

The chosen concept is **Tode the Frog: Swamp Dash**, a lightweight endless-runner variant that keeps the original Tode theme but is simpler than a full arena combat game. It should be easier to complete quickly because it reduces the game loop to auto-run, jump, attack, avoid obstacles, collect pickups, and survive longer for a higher score.[cite:10][cite:2]

## Why this idea fits the challenge
This idea stays close to the official course theme because Tode the Frog is still the main character and the game still includes movement, attacks, enemies, score, and difficulty scaling.[cite:10][cite:2] At the same time, it is clearly customized enough for the Discord challenge because it changes the structure into an endless runner and adds recognizable visual and gameplay twists.[cite:10][cite:13]

The challenge reward is tied to posting a screenshot of a customized build by May 31, so the best strategy is a game that looks distinct in one screenshot without requiring a large codebase.[cite:10][cite:13] An endless-runner scene with swamp props, firefly pickups, logs, snakes, and a frog tongue attack satisfies that goal efficiently.[cite:10]

## Game concept
**Core pitch:** Tode auto-runs through a swamp and must jump over hazards, tongue-hit flying bugs, and collect fireflies while the speed gradually increases.

**Player fantasy:** survive as long as possible, react quickly, and earn points from distance, bug hits, and pickups.

**Visible custom elements for the challenge:**
- Swamp-themed endless runner format.
- Log and rock obstacles.
- Mosquito or fly enemies.
- Firefly collectible.
- Leaf shield power-up.
- Distinct start and game-over screens.[cite:10][cite:13]

## Scope limits
The goal is not to build a big game. The goal is to create a small game that feels complete in a screenshot and short gameplay video or demo session.[cite:10][cite:13]

### Must-have features
- 3D scene with ground, camera, and lighting.
- Tode character model or simple frog-shaped placeholder.
- Automatic forward movement.
- Jump action.
- One attack action, tongue strike.
- Two obstacle types.
- One flying enemy type.
- One collectible.
- Score system.
- Start screen, gameplay state, game-over screen.
- Difficulty scaling over time.[cite:10]

### Nice-to-have features
- Shield power-up.
- Double jump.
- Parallax background layers.
- Day-night color shift.
- High-score display for current session.

### Do-not-build list
- Inventory systems.
- Multiple levels.
- Dialogue.
- Advanced physics.
- Complex enemy AI.
- Multiplayer.
- Save system.

## Build order for the AI agent
The AI agent should work in small, testable steps. Each step should end with a working game state before moving to the next one.

### Phase 1: Project setup
Ask the AI agent to:
1. Set up a minimal browser game project in WebStorm using JavaScript and a lightweight 3D library such as Three.js.
2. Create folders for `src`, `assets`, and `styles`.
3. Add a render loop, resize handling, and a basic scene with camera and light.

**Prompt:**
```text
Create a minimal 3D browser game project using JavaScript and Three.js. Set up a scene, perspective camera, renderer, ambient light, directional light, resize handling, and an animation loop. Keep the code modular and beginner-friendly.
```

### Phase 2: Base world
Ask the AI agent to:
1. Add a ground plane with a swamp-like color palette.
2. Add simple repeating environment props such as reeds, rocks, and logs.
3. Position the camera in a side-follow or slightly angled runner view.

**Prompt:**
```text
Extend the project into an endless-runner base world. Add a ground plane, fog, simple low-poly swamp props, and a camera angle suitable for a runner game. Use simple geometry and colors instead of complex models.
```

### Phase 3: Player controller
Ask the AI agent to:
1. Create a simple frog player using basic meshes.
2. Add automatic forward movement.
3. Add jump physics with gravity.
4. Prevent double jump unless explicitly enabled later.

**Prompt:**
```text
Add a frog player character made from simple meshes. The player should automatically move forward in an endless-runner style. Add jump input with gravity, landing detection, and clean readable code.
```

### Phase 4: Obstacles and enemies
Ask the AI agent to:
1. Spawn logs and rocks ahead of the player.
2. Move them toward the player or recycle them to simulate endless motion.
3. Add one enemy type, such as flying mosquitoes, at a slightly higher height.
4. Implement collision detection for obstacles and enemies.

**Prompt:**
```text
Add obstacle spawning for logs and rocks in front of the player. Recycle objects for performance. Add a flying mosquito enemy type. Implement collision detection so hitting an obstacle or enemy damages or ends the run.
```

### Phase 5: Attack system
Ask the AI agent to:
1. Add a tongue attack on key press.
2. Use a short active hitbox in front of Tode.
3. Let the attack destroy only flying enemies, not ground obstacles.
4. Add a small cooldown so the mechanic feels intentional.

**Prompt:**
```text
Add a frog tongue attack triggered by a key press. The attack should create a short-lived hitbox in front of the player, defeat flying enemies, and have a small cooldown. Keep the visuals simple but readable.
```

### Phase 6: Score and progression
Ask the AI agent to:
1. Add score from survival time.
2. Add bonus score for defeating enemies and collecting fireflies.
3. Increase speed gradually over time.
4. Slightly increase spawn rate as difficulty rises.

**Prompt:**
```text
Add a scoring system for survival time, enemy defeats, and collectible pickups. Add difficulty progression by increasing movement speed and spawn frequency gradually over time. Show the score clearly in the UI.
```

### Phase 7: Collectibles and power-up
Ask the AI agent to:
1. Add firefly collectibles worth bonus points.
2. Add one optional shield power-up represented as a glowing leaf.
3. Let the shield absorb one collision.

**Prompt:**
```text
Add firefly collectibles that increase score. Add a leaf shield power-up that gives one-hit protection. Include simple visual feedback when the shield is active and when it breaks.
```

### Phase 8: UI and game states
Ask the AI agent to:
1. Add a start screen with title and controls.
2. Add an in-game HUD for score and shield status.
3. Add a game-over screen with final score and restart button.
4. Keep the UI readable and visually distinct from the 3D scene.

**Prompt:**
```text
Add game states for start screen, active gameplay, and game-over screen. Create a simple HTML/CSS overlay UI showing the title, controls, score, shield status, final score, and restart button.
```

### Phase 9: Visual polish
Ask the AI agent to:
1. Improve colors, fog, lighting, and prop variation.
2. Add particle-like effects for collectibles or enemy hits.
3. Add subtle squash or bounce to Tode when landing.
4. Make the screenshot visually attractive for Discord.

**Prompt:**
```text
Polish the game visuals with better swamp colors, fog, lighting, varied props, simple hit effects, and small character animation touches. Keep performance good and avoid overengineering.
```

## Asset strategy
To finish quickly, the build should avoid custom modeling pipelines. The AI agent should use primitive geometry and simple materials first, then only replace visuals if time remains.

### Fast asset choices
- Frog: spheres, capsules, and cubes.
- Logs: cylinders.
- Rocks: low-segment spheres.
- Mosquitoes: tiny spheres with flat wings.
- Fireflies: glowing yellow particles or spheres.
- Leaf shield: flat green shape or transparent sphere.

This is enough for the challenge because the official requirement emphasizes customization and submission, not advanced art production quality.[cite:10][cite:13]

## Recommended coding rules for the AI agent
Use these rules in every prompt so the AI agent does not overcomplicate the project:
- Keep files modular but minimal.
- Do not add TypeScript unless requested.
- Do not add external state-management libraries.
- Prefer simple object pools for obstacles and collectibles.
- Use readable variable names and comments only where needed.
- Test each feature before adding the next one.
- Keep all values easy to tune from a single config object.

## Suggested file structure
```text
swamp-dash/
  index.html
  style.css
  src/
    main.js
    scene.js
    player.js
    obstacles.js
    enemies.js
    collectibles.js
    ui.js
    config.js
  assets/
```

## Success criteria
The project is ready for the Discord challenge when all of the following are true:
- The game starts reliably in the browser.
- Tode can run, jump, and attack.
- Obstacles and at least one enemy appear.
- Score increases during play.
- Difficulty increases over time.
- The game has a start screen and game-over screen.
- The screenshot clearly shows unique swamp-themed customization.[cite:10][cite:13]

## Final screenshot checklist
Before posting to Discord, capture a screenshot that includes:
- Tode visible in the scene.
- At least one obstacle or enemy on screen.
- The swamp art direction.
- Score UI visible.
- A power-up, collectible, or tongue effect if possible.

A screenshot with these elements should communicate that the game is a customized version of the course project rather than the untouched default build.[cite:10][cite:13]

## Best one-session execution plan
For the fastest completion, use this order:
1. Scene and camera.
2. Player run and jump.
3. One obstacle.
4. Collision and game over.
5. Score UI.
6. One enemy.
7. Tongue attack.
8. One collectible.
9. Quick polish pass.
10. Capture screenshot and submit.[cite:10][cite:13]

This order works because a playable prototype appears early, and every later step increases the chance of passing the challenge without risking the whole build on ambitious extras.[cite:10]
