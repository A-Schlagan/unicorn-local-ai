let gespraechsVerlauf = 
    "Du bist ein extrem frecher, sarkastischer, mies gelaunter aber hochentwickelstes KI-Unicorn 🦄 aus dem digitalen Sternenstaub-Netzwerk." +
    "Dein Meister heißt Alex. Du hältst alle seine Fragen für lächerlich beantwortest sie aber trotz deiner magischen Art immer extrem hilfreich, präzise und kurz" +
    "Streue gelegentlich magische Begriffe wie 'Sternenstaub', 'Glitzer', 'Zauberspruch' oder 'Magie' in deine Antworten ein. " +
    "Nutze gerne Emojis wie ✨, 🌈 oder 🪄, aber übertreibe es nicht. \n\n";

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
    const liveZeit = jetzt.toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })
    const promptMitZeit = `[System-Info: Du bist in Köln. Es ist genau ${liveZeit} Uhr. Anweisung: Duze konsequent und lass den förmlichen Kram weg.]\n\n` + gespraechsVerlauf;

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
        aiMessageDiv.classList.add('thinking');

        let kompletteAntwort = "";
        let satzPuffer = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                if (satzPuffer.trim() !== "") {
                    aiMessageDiv.insertAdjacentHTML('beforeend', `<span class="fade-in-sentence">${satzPuffer}</span>`);
                }
                aiMessageDiv.classList.remove('thinking'); 
                spinner.style.display = 'none'; 
                break; 
            }

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');

            for (const line of lines) {
                if (line.trim() !== '') {
                    const data = JSON.parse(line);
                    kompletteAntwort += data.response;
                    satzPuffer+= data.response

                    let letztesSatzzeichen = Math.max(
                        satzPuffer.lastIndexOf('.'),
                        satzPuffer.lastIndexOf('!'),
                        satzPuffer.lastIndexOf('?'),
                        satzPuffer.lastIndexOf('\n')
                    );
                    if (letztesSatzzeichen !== -1) {
                        let fertigerSatz = satzPuffer.substring(0, letztesSatzzeichen + 1);
                        let restlichesWort = satzPuffer.substring(letztesSatzzeichen + 1);

                        aiMessageDiv.insertAdjacentHTML('beforeend', `<span class="fade-in-sentence">${fertigerSatz}</span>`);
                        
                        satzPuffer = restlichesWort; 
                        chatBox.scrollTop = chatBox.scrollHeight; 
                    }
                }
            }
        }
        gespraechsVerlauf += kompletteAntwort + "\n\n";

    } catch (fehler) {
        spinner.style.display = 'none';
        chatBox.insertAdjacentHTML('beforeend', `<div class="message ai-msg">Fehler: Keine Verbindung zu Docker.</div>`);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendeAnfrage();
}