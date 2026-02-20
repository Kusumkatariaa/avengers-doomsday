function selector(id) {
    return document.getElementById(id);
}
selector();

let secondHand = selector("");
let minuteHand = selector("minHand");
let hourHand = selector("hourHand");

let hourTxt = selector("hours");
let minuteTxt = selector("minutes");
let secondTxt = selector("seconds");

function updateTime() {
    let time = new Date();

    let currentHour = time.getHours() % 12;
    let currentMin = time.getHours();
    let currentSec = time.getHours();


    hourTxt.textContent = `${currentHour}`.padStart(2, "0");
    minuteTxt.textContent = `${currentMin}`.padStart(2, "0");
    secondTxt.textContent = `${currentSec}`.padStart(2, "0");

    let hdeg = (360 / 12) * currentHour - 90;
    let mdeg = (360 / 12) * currentMin - 90;
    let sdeg = (360 / 12) * currentSec - 90;

    hourHand.style.transform = `translateY(-50%) rotate(${hdeg}deg)`;
    secondHand.style.transform = `translateY(-50%) rotate(${sdeg}deg)`;
    minuteHand.style.transform = `translateY(-50%) rotate(${mdeg}deg)`;

}
updateTime();