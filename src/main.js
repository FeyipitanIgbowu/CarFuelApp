const {canBeDriven, getFuelLevel, isOff, isOn,getFuelLevel } = require("./CarFuelApp");

let welcome = `===Welcome To Feyi's Car===
        Please select an option that suits your needs
    1 -> Start Car
    2 -> Stop Car
    3 -> Refuel Car
    4 -> Drive Car
    5 -> Check Car State
    0 -> Exit
    `;
console.log(welcome)
let choice = prompt("Choose an Option: ")
console.log(choice)
let response = parseInt(response, 10)

switch(response){
    case 1:
        console.log(isOn())
    case 2:
        console.log(isOff())
    case 3: 
        let response1 = prompt("How much fuel are you buying? : ")
        console.log(response1)
        let fuelLevel = parseInt(response1, 10)
        console.log(reFuel(fuelLevel))
    case 4:
        let response2 = prompt("What distance are you travelling today? :")
        console.log(response2)
        let distance = parseInt(response2, 10)
        console.log(canBeDriven(distance))
    case 5:
        consosole.log(getFuelLevel)
    case 0:
        console.log("Exiting....")
        break;
    default:
        console.log("Invalid option")

}
