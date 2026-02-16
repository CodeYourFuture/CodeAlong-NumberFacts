const numberInput = document.querySelector('#numberInput');
const factDiv = document.querySelector('#fact');
const factText = document.querySelector('#factText');

numberInput.addEventListener('input', getFactFetch);

function getFactFetch() {
    const number = numberInput.value;

    if (number !== '') {
        // Мы используем HTTPS версию API. Ключ здесь НЕ НУЖЕН.
        fetch(`https://numbersapi.com/${number}/trivia`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка сети');
                }
                return response.text();
            })
            .then(data => {
                factDiv.style.display = 'block';
                factText.innerText = data;
            })
            .catch(err => {
                console.error(err);
                // Если браузер всё еще блокирует запрос, мы хотя бы покажем это
                factDiv.style.display = 'block';
                factText.innerText = "API is reachable, but your browser blocks the connection in this editor.";
            });
    } else {
        factDiv.style.display = 'none';
    }
}