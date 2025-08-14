let wind = 0
let hum = 0
let pres = 0
let temp = 0
weatherbit.startWeatherMonitoring()
basic.forever(function () {
    temp = weatherbit.temperature()
    serial.writeValue("t", temp / 100)
    pres = weatherbit.pressure()
    serial.writeValue("p", pres / 256)
    hum = weatherbit.humidity()
    serial.writeValue("h", hum / 1024)
    wind = pins.analogReadPin(AnalogPin.P0)
    serial.writeValue("w", wind)
    if (wind < 100) {
        basic.showString("wenig Wind")
    } else if (wind < 300) {
        basic.showString("windig")
    } else {
        basic.showString("STURM")
    }
    basic.pause(2000)
})
