let ignition = false;
const fuel = 50;
let fuelLevel = 0;
let fuelEfficiency = 10;

function isOn() {
    let ignition = true;
    return ignition
}

function isOff(){
    return ignition
}

function reFuel(fuelLevel){
    if (fuelLevel > fuel){
        Error("The Tank Limit Is 50Litres");
    }
    else{
        return "You have successfully refueled"
        fuelLevel = fuel
    }
}

function canBeDriven(distance){
    if(!ignition) {
        Error("Car is off")
    }
        return "Welcome! Where are we going today?"
    }
    const fuelNeeded = distance / fuelEfficiency

    if (fuelNeeded > fuelLevel) {
        Error("Not enough fuel")
    }
   fuelLevel -= fuelNeeded 
}

function getFuelLevel(){
    return fuelLevel
}
module.exports = {isOn, isOff, reFuel, canBeDriven, getFuelLevel}
