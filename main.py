wind = 0
hum = 0
pres = 0
temp = 0
weatherbit.start_weather_monitoring()

def on_forever():
    global temp, pres, hum, wind
    temp = weatherbit.temperature()
    serial.write_value("t", temp / 100)
    pres = weatherbit.pressure()
    serial.write_value("p", pres / 256)
    hum = weatherbit.humidity()
    serial.write_value("h", hum / 1024)
    wind = pins.analog_read_pin(AnalogPin.P0)
    serial.write_value("w", wind)
    if wind < 60:
        basic.show_string("wenig Wind")
    else:
        basic.show_string("viel Wind")
    basic.pause(2000)
basic.forever(on_forever)
