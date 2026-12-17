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
let pine_tree2: Sprite = null
let pine_tree1: Sprite = null
let pine_tree: Sprite = null
let CactusType = 0
let dino: Sprite = null
let jumpies = 0
jumpies = 0
info.setScore(0)
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`level1`)
dino = sprites.create(assets.image`duckee`, SpriteKind.Player)
dino.setPosition(20, 90)
dino.ay = 500
forever(function () {
    pause(randint(900, 1200))
    CactusType = randint(1, 3)
    if (CactusType == 1) {
        pine_tree = sprites.createProjectileFromSide(assets.image`pinetree`, -110, 0)
        pine_tree.setPosition(165, 89)
        info.changeScoreBy(1)
        console.log("spawn tree " + info.score() + " type: plain")
    } else if (CactusType == 2) {
        pine_tree1 = sprites.createProjectileFromSide(assets.image`pinetree1`, -110, 0)
        pine_tree1.setPosition(165, 89)
        info.changeScoreBy(1)
        console.log("spawn tree " + info.score() + " type: bush")
    } else {
        pine_tree2 = sprites.createProjectileFromSide(assets.image`pinetree0`, -110, 0)
        pine_tree2.setPosition(165, 89)
        info.changeScoreBy(1)
        console.log("spawn tree " + info.score() + " type: christmas")
    }
})
