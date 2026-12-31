
const category = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const result = document.getElementById("result");

const units = {
    length: ["Kilometres", "Metres", "Centimetres"],
    weight: ["Kilograms", "Grams", "Milligrams"],
    temperature: ["Celsius", "Fahrenheit"],
    time: ["Hours", "Minutes", "Seconds"]
};

function updateUnits() {
    const selected = units[category.value];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    selected.forEach(function(unit) {
        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = option1.cloneNode(true);

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    if (selected.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.textContent = "0";
}

function convert() {
    const value = Number(inputValue.value);

    if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Enter a valid number";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;
    let converted;

    if (category.value === "length") {
        const factors = {
            Kilometres: 1000,
            Metres: 1,
            Centimetres: 0.01
        };

        converted = value * factors[from] / factors[to];
    }

    else if (category.value === "weight") {
        const factors = {
            Kilograms: 1000,
            Grams: 1,
            Milligrams: 0.001
        };

        converted = value * factors[from] / factors[to];
    }

    else if (category.value === "time") {
        const factors = {
            Hours: 3600,
            Minutes: 60,
            Seconds: 1
        };

        converted = value * factors[from] / factors[to];
    }

    else if (category.value === "temperature") {
        let celsius;

        if (from === "Celsius") {
            celsius = value;
        } else {
            celsius = (value - 32) * 5 / 9;
        }

        if (to === "Celsius") {
            converted = celsius;
        } else {
            converted = (celsius * 9 / 5) + 32;
        }
    }

    result.textContent = Number(converted.toFixed(4));
}

function swapUnits() {
    const temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    if (inputValue.value.trim() !== "") {
        convert();
    }
}

function clearConverter() {
    inputValue.value = "";
    result.textContent = "0";
    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 1;
}

async function copyResult() {
    const value = result.textContent;

    if (value === "0" || value === "Enter a valid number") {
        alert("Please convert a value first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = "Copied!";
        setTimeout(function() {
            copyBtn.textContent = "Copy Result";
        }, 1500);
    } catch {
        alert("Copy is not available. Please copy the result manually.");
    }
}

category.addEventListener("change", updateUnits);
convertBtn.addEventListener("click", convert);
swapBtn.addEventListener("click", swapUnits);
clearBtn.addEventListener("click", clearConverter);
copyBtn.addEventListener("click", copyResult);

updateUnits();
