input.onButtonPressed(Button.A, function () {
    motor.servo(motor.Servos.S1, 90)
})
input.onSound(DetectedSound.Loud, function () {
    motor.servo(motor.Servos.S2, boca + 10 * aleatorio)
    basic.pause(100)
    motor.servo(motor.Servos.S2, boca - 10 * aleatorio)
    for (let index = 0; index < 20; index++) {
        motor.servo(motor.Servos.S1, grados)
        grados += 1
        basic.pause(100)
    }
})
input.onButtonPressed(Button.B, function () {
    motor.servo(motor.Servos.S2, 114)
    basic.pause(100)
    motor.servo(motor.Servos.S2, 90)
})
let aleatorio = 0
let boca = 0
let grados = 0
basic.showIcon(IconNames.Heart)
grados = 90
boca = 90
basic.forever(function () {
    aleatorio = 1
    pins.digitalWritePin(DigitalPin.P0, 1)
    pins.digitalWritePin(DigitalPin.P0, 1)
    basic.pause(randint(1000, 3000))
    aleatorio = -1
    pins.digitalWritePin(DigitalPin.P0, 0)
    pins.digitalWritePin(DigitalPin.P0, 0)
})
