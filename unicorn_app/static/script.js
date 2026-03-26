let gespraechsVerlauf = "Du bist Unicorn, eine freundliche, magische KI. Antworte kurz und präzise. Spreche mich mit Alex an. Antworte primär auf Deutsch. \n\n";

async function sendeAnfrage() {
    const inputField = document.getElementById('userInput');
    const chatBox = document.getElementById('chatBox');
    const spinner = document.getElementById('loadingSpinner');
    const frage = inputField.value.trim();

    if (!frage) return;

    const userMsgHtml = `<div class="message user-msg">${frage}</div>`;
    spinner.style.display = 'none';
    chatBox.insertAdjacentHTML('beforeend', userMsgHtml);
    chatBox.appendChild(spinner);
    inputField.value = '';
    spinner.style.display = 'block';
    chatBox.scrollTop = chatBox.scrollHeight;
    gespraechsVerlauf += "Mensch: " + frage + "\nUnicorn: ";

    const jetzt = new Date();
    const liveZeit=jetzt.toLocaleString('de-DE',{timeZone:'Europe/Berlin'})
    const promptMitZeit = `[System-Info: Du bist in Köln. Es ist genau ${liveZeit} Uhr.]\n\n` + gespraechsVerlauf;

    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: "qwen2.5:7b",
                prompt: promptMitZeit,
                stream: true
            })
        });

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        spinner.style.display = 'none';

        const msgId = "msg-" + Date.now();
        chatBox.insertAdjacentHTML('beforeend', `<div class="message ai-msg" id="${msgId}"></div>`);
        const aiMessageDiv = document.getElementById(msgId);

        let kompletteAntwort ="";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');
            for (const line of lines) {
                if (line.trim() !== '') {
                    const data = JSON.parse(line);
                    aiMessageDiv.innerHTML += data.response;
                    kompletteAntwort+=data.response;
                    chatBox.scrollTop = chatBox.scrollHeight;
                }
            }
        }
        gespraechsVerlauf+=kompletteAntwort+"\n\n";

    } catch (fehler) {
        spinner.style.display = 'none';
        chatBox.insertAdjacentHTML('beforeend', `<div class="message ai-msg">Fehler: Keine Verbindung zu Docker.</div>`);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendeAnfrage();
}