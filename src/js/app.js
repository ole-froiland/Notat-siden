// DOM elementer
const noteInput = document.getElementById('noteInput');
const addButton = document.getElementById('addButton');
const notesList = document.getElementById('notesList');
const historyButton = document.getElementById('historyButton');
const micButton = document.getElementById('micButton');
const historyOverlay = document.getElementById('historyOverlay');
const historyClose = document.getElementById('historyClose');
const historyList = document.getElementById('historyList');

// Notatdata
let notes = [];
let completedNotes = [];

// Talegjenkjenning
let recognition = null;
let isListening = false;

// Initialisering
document.addEventListener('DOMContentLoaded', function() {
    loadNotes();
    loadCompletedNotes();
    renderNotes();
    initSpeechRecognition();
    
    // Event listeners
    addButton.addEventListener('click', addNote);
    noteInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addNote();
        }
    });
    
    // Historikk-knapp
    historyButton.addEventListener('click', openHistory);
    historyClose.addEventListener('click', closeHistory);
    historyOverlay.addEventListener('click', function(e) {
        if (e.target === historyOverlay) {
            closeHistory();
        }
    });
    
    // Mikrofon-knapp
    micButton.addEventListener('click', toggleSpeechRecognition);
});

// Legg til nytt notat
function addNote() {
    const noteText = noteInput.value.trim();
    
    if (noteText === '') {
        return;
    }
    
    const now = new Date();
    const note = {
        id: Date.now(),
        text: noteText,
        createdAt: now.toISOString(),
        timestamp: formatDate(now)
    };
    
    notes.unshift(note);
    saveNotes();
    renderNotes();
    noteInput.value = '';
    noteInput.focus();
}

// Fullfør notat
function completeNote(id) {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return;
    
    const note = notes[noteIndex];
    const noteElement = document.querySelector(`[data-note-id="${id}"]`);
    
    // Legg til animasjonsklasse
    noteElement.classList.add('completing');
    
    // Vent på at animasjonen er ferdig
    setTimeout(() => {
        // Flytt til fullførte notater
        const completedNote = {
            ...note,
            completedAt: new Date().toISOString(),
            completedTimestamp: formatDate(new Date())
        };
        completedNotes.unshift(completedNote);
        
        // Fjern fra aktive notater
        notes.splice(noteIndex, 1);
        
        // Lagre og oppdater visning
        saveNotes();
        saveCompletedNotes();
        renderNotes();
    }, 300);
}

// Slett notat
function deleteNote(id) {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex === -1) return;
    
    const note = notes[noteIndex];
    
    // Lagre i historikk før sletting
    const deletedNote = {
        ...note,
        deletedAt: new Date().toISOString(),
        deletedTimestamp: formatDate(new Date())
    };
    completedNotes.unshift(deletedNote);
    saveCompletedNotes();
    
    notes.splice(noteIndex, 1);
    saveNotes();
    renderNotes();
}

// Formater dato
function formatDate(date) {
    return date.toLocaleString('nb-NO', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Lagre notater til localStorage
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Lagre fullførte notater til localStorage
function saveCompletedNotes() {
    localStorage.setItem('completedNotes', JSON.stringify(completedNotes));
}

// Last notater fra localStorage
function loadNotes() {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
    }
}

// Last fullførte notater fra localStorage
function loadCompletedNotes() {
    const savedCompletedNotes = localStorage.getItem('completedNotes');
    if (savedCompletedNotes) {
        completedNotes = JSON.parse(savedCompletedNotes);
    }
}

// Render notater
function renderNotes() {
    if (notes.length === 0) {
        notesList.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                    <path d="M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
                <p>Ingen notater ennå</p>
                <p>Bruk feltet nedenfor for å legge til ditt første notat</p>
            </div>
        `;
        return;
    }
    
    notesList.innerHTML = notes.map(note => `
        <div class="note-item" data-note-id="${note.id}">
            <button class="delete-button" onclick="deleteNote(${note.id})" title="Slett notat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
            <div class="note-item-top">
                <div class="note-checkbox">
                    <input type="checkbox" id="check-${note.id}" onchange="completeNote(${note.id})">
                    <label for="check-${note.id}" class="checkbox-label"></label>
                </div>
                <div class="note-text">${escapeHtml(note.text)}</div>
            </div>
            <div class="note-item-bottom">
                <div class="note-timestamp">${note.timestamp}</div>
            </div>
        </div>
    `).join('');
}

// Escape HTML for sikkerhet
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Historikk
function openHistory() {
    renderHistory();
    historyOverlay.classList.add('active');
}

function closeHistory() {
    historyOverlay.classList.remove('active');
}

function renderHistory() {
    if (completedNotes.length === 0) {
        historyList.innerHTML = `
            <div class="history-empty">
                <p>Ingen historikk ennå</p>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = completedNotes.map(note => {
        const createdDate = note.createdAt ? formatDate(new Date(note.createdAt)) : note.timestamp;
        const deletedDate = note.completedAt ? formatDate(new Date(note.completedAt)) : (note.deletedTimestamp || note.completedTimestamp || '');
        
        return `
            <div class="history-item">
                <div class="history-item-text">${escapeHtml(note.text)}</div>
                <div class="history-item-dates">
                    <span>Opprettet: ${createdDate}</span>
                    <span>Fullført: ${deletedDate}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Talegjenkjenning (Speech Recognition)
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        micButton.style.display = 'none';
        return;
    }
    
    recognition = new SpeechRecognition();
    recognition.lang = 'nb-NO';
    recognition.interimResults = true;
    recognition.continuous = false;
    
    recognition.onresult = function(event) {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        noteInput.value = transcript;
    };
    
    recognition.onend = function() {
        stopListening();
    };
    
    recognition.onerror = function(event) {
        console.error('Talegjenkjenning feil:', event.error);
        stopListening();
    };
}

function toggleSpeechRecognition() {
    if (!recognition) {
        alert('Talegjenkjenning støttes ikke i denne nettleseren. Prøv Chrome eller Safari.');
        return;
    }
    
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
        startListening();
    }
}

function startListening() {
    isListening = true;
    micButton.classList.add('mic-active');
}

function stopListening() {
    isListening = false;
    micButton.classList.remove('mic-active');
}