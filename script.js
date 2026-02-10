const E = 2.7183;
let t = 158.91;
var P0 = 12000;
var r= 8.4611*10**-5;

function rateOfGrowth() {
    let population = parseFloat(document.getElementById("input-population").value);
    let time = parseFloat(document.getElementById("input-time").value);

    let volume = P0*E**r*t;

    let output =  `The answer is ${volume}`;
    document.getElementById("result-cone").innerText = output;
}