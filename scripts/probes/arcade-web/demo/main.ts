// SPDX-License-Identifier: BSD-3-Clause
// Collect twelve stars. Hold A to boost.
const sky = image.create(160, 120)
sky.fill(12)
for (let i = 0; i < 80; ++i) {
    sky.setPixel(randint(0, 159), randint(12, 119), i % 4 == 0 ? 1 : 11)
}
sky.fillCircle(132, 27, 16, 10)
sky.fillCircle(137, 23, 14, 12)
for (let x = 0; x < 160; x += 8) {
    sky.fillRect(x, randint(90, 108), 8, 30, 8)
}
sky.fillRect(0, 108, 160, 12, 15)
for (let x = 0; x < 160; x += 11) {
    sky.drawLine(x, 109, x + 5, 109, 6)
}
scene.setBackgroundImage(sky)
const ferry = sprites.create(img`
    .........666....
    ........69996...
    ...6...6911996..
    ..696..69999996.
    ..69966666666666
    5446111111111116
    .54666666996666.
    ..6..66666666...
    ...66...........
`, SpriteKind.Player)
ferry.setPosition(30, 60)
ferry.setStayInScreen(true)
controller.moveSprite(ferry, 78, 78)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(ferry, 135, 135)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    controller.moveSprite(ferry, 78, 78)
})
const star = sprites.create(img`
    ....5....
    ...515...
    ...515...
    ..51115..
    551111155
    ..51115..
    ...515...
    ...515...
    ....5....
`, SpriteKind.Food)
star.setPosition(92, 63)
info.setScore(0)
info.setLife(3)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function () {
    star.setPosition(randint(35, 145), randint(18, 98))
    info.changeScoreBy(1)
    if (info.score() >= 12) {
        game.splash("All stars aboard!")
        control.reset()
    }
})
game.onUpdateInterval(1350, function () {
    const rock = sprites.createProjectileFromSide(img`
        ..33333...
        .3222223..
        322332223.
        3222223223
        3222222223
        .32233223.
        ..322223..
        ...3333...
    `, -38 - 3 * info.score(), 0)
    rock.y = randint(18, 98)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (player, rock) {
    rock.destroy()
    info.changeLifeBy(-1)
})
info.onLifeZero(function () {
    game.splash("Ferry grounded", "A to try again")
    control.reset()
})
