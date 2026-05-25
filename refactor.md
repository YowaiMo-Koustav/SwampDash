# enhancement.md

## Goal
Enhance the existing Tode the Frog game so it feels like a proper **small 3D low-poly game** instead of a flat 1D/2.5D prototype. The updated game should have a cleaner start flow, better HUD, clearer instructions, collectible placement fixes, stronger camera depth, and a more polished low-poly/isometric visual direction inspired by the attached reference images.

## Reference style analysis
The attached images suggest a consistent direction that should guide the redesign.

### Visual language
- Use a **low-poly toy-like world** with simple geometry, bold readable silhouettes, and clean colors.
- Favor a **floating diorama / small arena** feel instead of a long flat runner lane.
- Add environmental props like trees, rocks, flowers, huts/houses, and small structures to create depth and scale cues.
- Keep materials mostly flat or softly shaded rather than realistic.

### Camera and 3D feel
- The references use **angled top-down / isometric / over-the-shoulder depth-rich framing**, not a flat side view.
- The player should be visible in context with space around them, so the scene reads as a real 3D play area.
- The ground should show perspective clearly through tiles, terrain edges, shadows, object spacing, and layered prop placement.

### UI direction
- Use **rounded HUD panels** with semi-transparent dark backgrounds or softly tinted glass panels.
- Put key information in corners or top-center: health, score/time, objective, controls.
- Make the game readable immediately with a title screen, instructions, and obvious interaction prompts.

## Problems to fix
The current game has these issues and they must be corrected in the enhancement pass:

1. The game feels too 1D and not spatial enough.
2. The UI/UX is weak and not visually attractive.
3. There is no proper start option.
4. The frog stands idle after opening while score begins to rise, which feels wrong.
5. Rewards sometimes spawn to the side of Tode and cannot be reached by the attack/interaction logic.
6. The game does not explain controls or objective clearly.
7. The current behind-the-back framing is not giving a strong, readable gameplay view.

## Target redesign
Reframe the game as a **small 3D swamp arena survival / collection game** with strong depth, simple exploration, readable HUD, and quick arcade gameplay.

### Core play loop
- Player spawns in a compact 3D arena.
- Press **Start** to begin the run.
- Move Tode around the arena.
- Avoid enemies.
- Use tongue attack to collect or hit valid targets in front of the frog.
- Pick up rewards placed on reachable lanes/positions.
- Score increases only after gameplay actually starts.
- Survive longer and collect more rewards for higher score.

## Mandatory changes

### 1. Add proper game states
Implement clear game states:
- `boot`
- `menu`
- `countdown`
- `playing`
- `paused`
- `gameover`

Rules:
- On load, show a **main menu overlay** instead of instantly starting gameplay.
- Main menu must include: game title, short objective, controls, and a big **Start Game** button.
- When Start is clicked, begin a **3-2-1 countdown**.
- Only after countdown ends should enemies move, score start increasing, timers begin, and collectibles become active.
- Add pause/resume support with a visible pause overlay.

### 2. Fix score timing bug
- Score must remain **0** before the player starts the run.
- Idle intro time must not count as survival time.
- Any time-based score logic must only run in `playing` state.
- If using delta time, gate all score accumulation behind `if (gameState === 'playing')`.

### 3. Fix collectible/reward placement bug
Current issue: rewards appear beside Tode in unreachable positions.

Implement the following:
- Rewards must spawn only on **valid reachable positions** inside the playable arena.
- Define a collectible spawn grid or nav-safe zone list.
- Never spawn rewards too close to walls, props, houses, or outside tongue reach corridors.
- If the tongue attack only works in front, then rewards must spawn in front-approachable lanes, not clipped into side offsets.
- Add a debug validator to reject spawn positions that overlap props, player start zone, or unreachable cells.
- If a reward is not collected after some time, despawn and respawn it elsewhere.

### 4. Improve camera for real 3D feel
Replace the current weak rear-only framing with one of these acceptable camera modes:

#### Preferred camera
**Three-quarter chase camera**:
- Camera behind and above Tode.
- Slight left or right offset.
- Tilted downward enough to show the arena ahead.
- Smooth lerp follow.
- Camera target should lead slightly in movement direction.

Suggested feel:
- Position offset similar to: back 8-12 units, up 6-9 units, lateral offset 2-4 units.
- Look target slightly ahead of player, not exactly at player origin.

#### Alternative camera
**Isometric angled arena camera**:
- Fixed angled camera showing the whole playfield with clear depth.
- Better if movement is arena-based rather than endless-runner-based.

Additional camera rules:
- Add subtle camera smoothing.
- Prevent camera clipping through props.
- Use shadows and scale cues so movement feels dimensional.
- Do not make the frog fill too much of the screen.

### 5. Redesign the world to feel 3D
Use the image references as style inspiration, but do not copy copyrighted characters or branded content.

Environment requirements:
- Replace any flat empty plane feeling with a **small low-poly swamp island / arena**.
- Prefer one of these ground styles:
    - grassy floating island with beveled edges,
    - stylized checker/path terrain with variation,
    - layered terrain patches with dirt paths and grass clusters.
- Add environmental props distributed for depth:
    - trees,
    - rocks,
    - reeds,
    - mushrooms or flowers,
    - one hut / house / wooden platform / swamp shrine.
- Add at least 3 depth layers: foreground prop cluster, midground play zone, background prop cluster.
- Add soft fog or atmospheric color to separate background from gameplay layer.
- Add contact shadows or directional shadows.

### 6. Improve player presentation
- Tode should be readable from the chosen camera angle.
- If current model only looks good from the back, improve the mesh/material colors so silhouette reads from above/behind.
- Add idle bounce, turn animation, and tongue attack anticipation/recovery.
- Make Tode face movement direction smoothly.
- Add a ring shadow or soft circular decal under Tode for grounding.

### 7. Make controls and objective clear
Add visible instructions in both menu and gameplay UI.

Menu must show:
- Move: WASD or Arrow Keys
- Attack / Tongue: F or Space
- Pause: P or Esc
- Objective: Collect rewards and survive enemy pressure

Gameplay HUD must show:
- Score
- Health / lives
- Current objective or short hint
- Controls hint in a small bottom corner panel

Optional:
- Show contextual hint like `Press F to tongue attack` during first few seconds.

### 8. Redesign HUD / UI
Use a more polished low-poly arcade HUD inspired by the references.

#### Layout recommendation
- **Top-left**: health / lives panel.
- **Top-center**: score or timer panel.
- **Top-right**: objective panel.
- **Bottom-left**: controls panel.
- **Bottom-right**: rewards collected / combo / enemy info panel.

#### Style rules
- Rounded corners.
- Dark translucent panel or subtle tinted glass effect.
- Bold readable headings.
- High contrast text.
- Accent colors: frog green, swamp teal, warm yellow.
- Small icons are allowed, but do not overcrowd.
- Add subtle hover/press animation to menu buttons.

#### UX rules
- Important info should be readable in under 1 second.
- Do not hide controls completely.
- Start and game-over overlays must feel intentional, not default HTML.

### 9. Add a proper start screen
Create a landing overlay before gameplay:
- Game title: `Tode the Frog` with subtitle such as `Swamp Dash` or `Swamp Survival`.
- One-sentence objective.
- Controls card.
- Start button.
- Optional secondary button for `How to Play` or `Retry` after first run.
- Background should show the 3D scene dimmed/blurred slightly behind the overlay.

### 10. Improve moment-to-moment feedback
Add small polish touches:
- Pickup animation on rewards.
- Floating `+score` text.
- Hit flash on enemy or player damage.
- Brief squash/stretch or bob when Tode lands.
- Sound hooks if easy, but visual feedback is more important.

## Recommended art direction
Combine the best parts of the references:
- From the Pokémon-like example: readable HUD framing and cheerful low-poly environment composition.
- From the floating island example: compact diorama arena with props and elevation cues.
- From the checkerboard examples: clear perspective and strong camera depth, but reduce harsh synthetic colors unless used intentionally for a special zone.

Preferred final aesthetic:
- Bright sky.
- Soft swamp-green terrain.
- Cute low-poly props.
- Strong camera angle.
- Modern arcade HUD.

## Technical implementation guidance

### Gameplay architecture
Refactor or confirm these systems:
- `GameStateManager`
- `UIManager`
- `SpawnManager`
- `CameraController`
- `PlayerController`
- `CollectibleManager`
- `EnemyManager`

### Spawn logic rules
- Maintain a list of legal spawn cells/points.
- Check collision against static prop bounds.
- Check minimum distance from player spawn.
- Check that spawn is inside camera-visible gameplay region.
- Re-roll invalid points.

Pseudo-logic:
```js
function getValidCollectibleSpawn() {
  for (let i = 0; i < 30; i++) {
    const point = randomSpawnPoint();
    if (
      isInsidePlayableArea(point) &&
      !intersectsStaticProps(point) &&
      !tooCloseToPlayer(point) &&
      isReachableFromArena(point)
    ) {
      return point;
    }
  }
  return fallbackSpawnPoint;
}
```

### Camera pseudo-logic
```js
const desiredPosition = player.position
  .clone()
  .add(new THREE.Vector3(cameraSideOffset, cameraHeight, cameraBackOffset));

camera.position.lerp(desiredPosition, 0.08);
lookTarget.lerp(player.position.clone().add(playerForward.clone().multiplyScalar(lookAhead)), 0.12);
camera.lookAt(lookTarget);
```

### UI state logic
```js
if (gameState === 'menu') showMenu();
if (gameState === 'countdown') showCountdown();
if (gameState === 'playing') showHUD();
if (gameState === 'paused') showPauseOverlay();
if (gameState === 'gameover') showGameOver();
```

## Concrete tasks Gemini CLI should perform

### Task 1: Inspect project
- Find the main game entry file.
- Find render loop.
- Find score update logic.
- Find player movement and attack logic.
- Find collectible spawn logic.
- Find HUD HTML/CSS/JS.
- Summarize current architecture before editing.

### Task 2: Implement menu and state flow
- Add menu overlay and start button.
- Add countdown state.
- Prevent gameplay systems from running until countdown ends.
- Add pause and game-over overlays.

### Task 3: Fix reward spawning
- Replace naive random spawn logic with validated spawn points.
- Ensure rewards appear in reachable zones.
- Test collection from multiple directions.

### Task 4: Upgrade camera
- Replace flat or weak behind-the-player camera with a smooth 3D chase or isometric camera.
- Tune until environment depth is obvious.

### Task 5: Rebuild environment
- Create a compact low-poly swamp arena.
- Add props and one focal landmark structure.
- Improve lighting, fog, and shadows.

### Task 6: Improve HUD and overlays
- Rewrite HUD structure and styles.
- Add controls help and objective panel.
- Make the start/game-over screens visually appealing.

### Task 7: Add feedback polish
- Add pickup feedback.
- Add damage feedback.
- Add start countdown and pause feedback.

### Task 8: Verify bugs are fixed
Confirm all of these after implementation:
- No score gain before pressing Start.
- Rewards always spawn in collectible positions.
- Controls are visible.
- Camera feels 3D.
- Scene no longer feels like a flat lane.
- UI looks intentional and game-like.

## Acceptance criteria
The enhancement is complete only if all these are true:
- The first screen is a proper start menu.
- The game begins only after player input and countdown.
- Score starts only during actual play.
- Rewards are reachable and collectible.
- Tode is readable and centered in a depth-rich 3D scene.
- The environment has multiple props and clear perspective.
- The HUD is attractive and informative.
- The player understands controls without external explanation.
- The final result visually resembles a small polished low-poly 3D arcade game inspired by the reference images.

## Output expectation
Gemini CLI should update the codebase directly and, after changes, provide:
1. A summary of files changed.
2. A short list of bugs fixed.
3. Any tuning constants worth adjusting later.
4. A note on which camera mode was chosen and why.