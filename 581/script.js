document.addEventListener('DOMContentLoaded', () => {
  const noteInput = document.getElementById('noteInput');
  const addNoteBtn = document.getElementById('addNoteBtn');
  const notesContainer = document.getElementById('notesContainer');

  function loadNotes() {
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    notesContainer.innerHTML = '';

    notes.forEach((note, index) => {
      const noteDiv = document.createElement('div');
      noteDiv.className = 'note';
      noteDiv.innerHTML = `
        ${note}
        <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
      `;
      notesContainer.appendChild(noteDiv);
    });
  }

  function addNote() {
    const noteText = noteInput.value.trim();
    if (!noteText) return;

    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    notes.push(noteText);
    localStorage.setItem('notes', JSON.stringify(notes));

    noteInput.value = '';
    loadNotes();
  }

  addNoteBtn.addEventListener('click', addNote);

  // Make deleteNote globally accessible
  window.deleteNote = function(index) {
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    notes.splice(index, 1);
    localStorage.setItem('notes', JSON.stringify(notes));
    loadNotes();
  };

  loadNotes();
});
