const numberInput = document.getElementById("numberInput");

numberInput.addEventListener("input", getFactFetch);

function getFactFetch() {
    const value = numberInput.value; // get the latest value
    const result = document.getElementById("fact-text");

    if (value === "") {
        result.style.display = "none";
        result.textContent = "";
        return;
    }

    fetch(`http://numbersapi.com/`+value)
        .then(response => response.text())
        .then(data => {
            result.style.display = "block";
            result.textContent = data;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            result.style.display = "block";
            result.textContent = "Something went wrong. Please try again.";
        });
}
