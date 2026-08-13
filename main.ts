serial.setBaudRate(BaudRate.BaudRate115200)
basic.forever(function () {
    serial.writeValue("P1", pins.analogReadPin(AnalogReadWritePin.P1))
    serial.writeValue("P2", pins.analogReadPin(AnalogReadWritePin.P2))
    basic.pause(500)
})
