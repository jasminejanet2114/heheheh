document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('nextButton');
    const birthdayNote = document.getElementById('birthdayNote');
    
    if (!nextButton || !birthdayNote) {
        console.error("Error: Could not find 'nextButton' or 'birthdayNote' element. Check your IDs in HTML.");
        return;
    }

    nextButton.addEventListener('click', () => {
        birthdayNote.classList.add('visible'); 
        nextButton.style.display = 'none';
        console.log("Note displayed with heart!");
    });
});