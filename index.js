let homePoints = document.getElementById("home-points")
let guestPoints = document.getElementById("guest-points")
let homeCount = 0
let guestCount = 0

function homePlus1() {
    homeCount += 1
    homePoints.textContent = homeCount
}

function homePlus2() {
    homeCount += 2
    homePoints.textContent = homeCount
}

function homePlus3() {
    homeCount += 3
    homePoints.textContent = homeCount
}

function guestPlus1() {
    guestCount += 1
    guestPoints.textContent = guestCount
}

function guestPlus2() {
    guestCount += 2
    guestPoints.textContent = guestCount
}

function guestPlus3() {
    guestCount += 3
    guestPoints.textContent = guestCount
}