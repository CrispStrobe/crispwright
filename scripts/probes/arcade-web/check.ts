// SPDX-License-Identifier: BSD-3-Clause
const launches = settings.readNumber("launches") || 0
settings.writeNumber("launches", launches + 1)
scene.setBackgroundColor(launches + 1)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    music.playTone(440, 300)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    control.reset()
})
game.onUpdate(function () {
    scene.setBackgroundColor(controller.A.isPressed() ? 7 : controller.left.isPressed() ? 8 : launches + 1)
})
