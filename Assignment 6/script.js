let count = 0;

const countDisplay = document.getElementById("count");

const incrementBtn = document.getElementById("increment");

const decrementBtn = document.getElementById("decrement");

const resetBtn = document.getElementById("reset");

const positiveValue = document.getElementById("positiveValue");

const negativeValue = document.getElementById("negativeValue");

const zeroValue = document.getElementById("zeroValue");


function updateCounter() {


    countDisplay.textContent = count;

    if (count > 0) {

        countDisplay.style.color = "green";

    }

    else if (count < 0) {

        countDisplay.style.color = "red";

    }

    else {

        countDisplay.style.color = "black";

    }

    if (count > 0) {

        positiveValue.textContent = count;

    }

    else {

        positiveValue.textContent = 0;

    }

    if (count < 0) {

        negativeValue.textContent = count;

    }

    else {

        negativeValue.textContent = 0;

    }

    if (count === 0) {

        zeroValue.textContent = 0;

    }

    else {

        zeroValue.textContent = 0;

    }

}


incrementBtn.addEventListener("click", function() {

    count++;

    updateCounter();

});


decrementBtn.addEventListener("click", function() {

    count--;

    updateCounter();

});


resetBtn.addEventListener("click", function() {

    count = 0;

    updateCounter();

});

updateCounter();
