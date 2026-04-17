serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    serial_data = serial.readUntil(serial.delimiters(Delimiters.NewLine))
    if (serial_data == "omhoog") {
        basic.showLeds(`
            . . . . .
            . . # . .
            . . # . .
            . # # # .
            . . . . .
            `)
    } else if (serial_data == "rechts") {
        basic.showLeds(`
            . . . . .
            . # . . .
            . # # # .
            . # . . .
            . . . . .
            `)
    } else if (serial_data == "links") {
        basic.showLeds(`
            . . . . .
            . . . # .
            . # # # .
            . . . # .
            . . . . .
            `)
    }
})
let serial_data = ""
serial.redirectToUSB()
