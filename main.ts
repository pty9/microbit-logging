let left_val = 0
let right_val = 0
basic.forever(function () {
    left_val = TinkerBott.tracking(TinkerBott.MbPins.Left)
    right_val = TinkerBott.tracking(TinkerBott.MbPins.Right)
    serial.writeValue("left", left_val)
    serial.writeValue("right", right_val)
    basic.pause(80)
})
