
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
    const selectedUnits = units[category.value];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    selectedUnits.forEach(function(unit) {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });

    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 1;

    result.textContent = "Your result will appear here";
}

function convert() {
    const value = Number(inputValue.value);

    if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid number";
        return;
    }

    const categoryName = category.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    let answer;

    if (categoryName === "temperature") {
        if (from === to) {
            answer = value;
        } else if (from === "Celsius") {
            answer = (value * 9 / 5) + 32;
        } else {
            answer = (value - 32) * 5 / 9;
        }
    } else {
        const factors = {
            length: {
                Kilometres: 1000,
                Metres: 1,
                Centimetres: 0.01
            },
            weight: {
                Kilograms: 1000,
                Grams: 1,
                Milligrams: 0.001
            },
            time: {
                Hours: 3600,
                Minutes: 60,
                Seconds: 1
            }
        };

        answer = value * factors[categoryName][from] /
            factors[categoryName][to];
    }

    result.textContent = answer.toFixed(4) + " " + to;
}

function swapUnits() {
    const oldFrom = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = oldFrom;
    convert();
}

function clearConverter() {
    inputValue.value = "";
    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 1;
    result.textContent = "Your result will appear here";
}

function copyResult() {
    navigator.clipboard.writeText(result.textContent)
        .then(function() {
            alert("Result copied!");
        })
        .catch(function() {
            alert("Could not copy the result.");
        });
}

category.addEventListener("change", updateUnits);
convertBtn.addEventListener("click", convert);
swapBtn.addEventListener("click", swapUnits);
clearBtn.addEventListener("click", clearConverter);
copyBtn.addEventListener("click", copyResult);

updateUnits();
