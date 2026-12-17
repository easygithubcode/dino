controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (dino.isHittingTile(CollisionDirection.Bottom)) {
        dino.vy = -220
        music.play(music.melodyPlayable(music.jumpUp), music.PlaybackMode.UntilDone)
    }
})
let pine_tree: Sprite = null
let dino: Sprite = null
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`level1`)
dino = sprites.create(assets.image`duckee`, SpriteKind.Player)
dino.setPosition(20, 90)
dino.ay = 500
game.onUpdateInterval(1500, function () {
    pine_tree = sprites.createProjectileFromSide(assets.image`pinetree`, -110, 0)
    pine_tree.setPosition(165, 89)
})
