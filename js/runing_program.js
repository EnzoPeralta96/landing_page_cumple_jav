let isRunning = false;

async function runProgram() {
    if (isRunning) return;

    isRunning = true;
    const btn = document.getElementById('runBtn');
    const consoleDiv = document.getElementById('console');
    const music = document.getElementById('birthdayMusic');
    const musicBtn = document.getElementById('musicBtn');

    // Reproducir música de cumpleaños
    music.play().then(() => {
        musicBtn.classList.add('playing');
    }).catch(err => {
        console.log('No se pudo reproducir la música automáticamente:', err);
    });

    btn.disabled = true;
    btn.textContent = '⏳ Ejecutando...';
    consoleDiv.innerHTML = '';

    const lines = [
        { text: 'C:\\FelizCumpleJavier> dotnet run', class: 'white', delay: 100 },
        { text: '', class: 'white', delay: 500 },
        { text: ' Inicializando protocolo de celebración...', class: 'cyan', delay: 1500 },
        { text: '', class: 'white', delay: 800, clear: true },
        { text: '\t*************************************************', class: 'separator', delay: 300 },
        { text: '\t     ¡FELIZ CUMPLEAÑOS, JAVIER 🥳🎉!   ', class: 'cyan', delay: 300 },
        { text: '\t*************************************************', class: 'separator', delay: 500 },
        { text: '', class: 'white', delay: 300 },
        { text: '\tEjecutando lista de agradecimientos:', class: 'white', delay: 500 },
        { text: '', class: 'white', delay: 300 },
        { text: ' [+] Salud y éxito en todos los proyectos.', class: 'white', delay: 800 },
        { text: ' [+] Un año lleno de código limpio y cero bugs.', class: 'white', delay: 800 },
        { text: ' [+] Gracias por ser inspiración y guía.', class: 'white', delay: 800 },
        { text: '', class: 'white', delay: 500 },
        { text: '\t-------------------------------------------------', class: 'separator', delay: 300 },
        { text: '\t   return "¡Que pases un día excelente!";', class: 'cyan', delay: 300 },
        { text: '\t-------------------------------------------------', class: 'separator', delay: 500 },
        { text: '', class: 'white', delay: 300 },
        { text: 'C:\\FelizCumpleJavier> ', class: 'white', delay: 500, cursor: true }
    ];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line.clear) {
            await sleep(line.delay);
            consoleDiv.innerHTML = '';
            continue;
        }

        await sleep(line.delay);

        const lineDiv = document.createElement('div');
        lineDiv.className = `console-line ${line.class}`;
        lineDiv.textContent = line.text;

        if (line.cursor) {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            lineDiv.appendChild(cursor);
        }

        consoleDiv.appendChild(lineDiv);
        consoleDiv.scrollTop = consoleDiv.scrollHeight;
    }

    btn.disabled = false;
    btn.textContent = '🔄 Ejecutar de nuevo';
    isRunning = false;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Función para controlar la música
function toggleMusic() {
    const music = document.getElementById('birthdayMusic');
    const musicBtn = document.getElementById('musicBtn');

    if (music.paused) {
        music.play().then(() => {
            musicBtn.classList.add('playing');
        }).catch(err => {
            console.log('Error al reproducir música:', err);
        });
    } else {
        music.pause();
        musicBtn.classList.remove('playing');
    }
}

// Función para abrir/cerrar el modal de documentación
function toggleDocumentation() {
    const modal = document.getElementById('docModal');
    modal.classList.toggle('show');
}

// Cerrar el modal al hacer clic fuera de él
window.onclick = function(event) {
    const modal = document.getElementById('docModal');
    if (event.target === modal) {
        modal.classList.remove('show');
    }
}