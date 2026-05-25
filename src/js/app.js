// DOM elementer
const noteInput = document.getElementById('noteInput');
const addButton = document.getElementById('addButton');
const notesList = document.getElementById('notesList');
const historyButton = document.getElementById('historyButton');
const micButton = document.getElementById('micButton');

// Notatdata
let notes = [];
let completedNotes = [];

// Initialisering
document.addEventListener('DOMContentLoaded', function() {
    loadNotes();
    loadCompletedNotes();
    renderNotes();
    
    // Event listeners
    addButton.addEventListener('click', addNote);
    noteInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addNote();
        }
    });
    
    // Historikk-knapp
    historyButton.addEventListener('click', function() {
        console.log('Historikk-knapp klikket (ikke implementert ennå)');
    });
    
    // Mikrofon-knapp
    micButton.addEventListener('click', function() {
        console.log('Mikrofon-knapp klikket (ikke implementert ennå)');
    });
});

// Legg til nytt notat
function addNote() {
    const noteText = noteInput.value.trim();
    
    if (noteText === '') {
        return;
    }
    
    const note = {
        id: Date.now(),
        text: noteText,
        timestamp: new Date().toLocaleString('nb-NO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        })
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
            completedAt: new Date().toISOString()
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
    notes = notes.filter(note => note.id !== id);
    saveNotes();
    renderNotes();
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
            <div class="note-checkbox">
                <input type="checkbox" id="check-${note.id}" onchange="completeNote(${note.id})">
                <label for="check-${note.id}" class="checkbox-label"></label>
            </div>
            <div class="note-text">${escapeHtml(note.text)}</div>
            <div class="note-timestamp">${note.timestamp}</div>
            <button class="delete-button" onclick="deleteNote(${note.id})" title="Slett notat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
    `).join('');
}

// Escape HTML for sikkerhet
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}