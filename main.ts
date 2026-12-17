controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (dino.isHittingTile(CollisionDirection.Bottom)) {
        dino.vy = -220
        music.play(music.melodyPlayable(music.jumpUp), music.PlaybackMode.UntilDone)
        jumpies += 1
        console.log("jump " + jumpies)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    game.setGameOverMessage(false, "you got " + info.score() + " points!")
    game.gameOver(false)
})
let pine_tree: Sprite = null
let dino: Sprite = null
let jumpies = 0
jumpies = 0
info.setScore(0)
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`level1`)
dino = sprites.create(assets.image`duckee`, SpriteKind.Player)
dino.setPosition(20, 90)
dino.ay = 500
game.onUpdateInterval(1500, function () {
    pine_tree = sprites.createProjectileFromSide(assets.image`pinetree`, -110, 0)
    pine_tree.setPosition(165, 89)
    info.changeScoreBy(1)
    console.log("spawn tree " + info.score())
})
