const {isOn, isOff, reFuel, canBeDriven, getFuelLevel} = require('../src/CarFuelApp')

test('Test that the car can come on', () => {
    let response = isOn()
    expect(response).toBe(true)
})

test('Test that the car can go off', () => {
    let response = isOff()
    expect(response).toBe(false)
})

test('Test for fuel limit', () => {
    expect(()=> {
        throw new Error("The Tank Limit Is 50Litres")
    }).toThrow(reFuel(51))
    
})

test('Test that the car can be fueled', () => {
    let response = reFuel(20)
    expect(response).toBe("You have successfully refueled")
})

test('Test that the car cannot be driven when its off', () => {
    isOff()
    expect(()=> {
        throw new Error("Car is off")
    }).toThrow(canBeDriven(10))
})

test('Test that the car can be driven when its on', () => {
    isOn()
    expect(canBeDriven(10)).toBe("Welcome! Where are we going today?")
})