/**
 * Hospital Management System Simulation Logic
 * Implemented using pure JavaScript for Patient Record Management.
 */

// Data Structure: Array to hold patient objects
let patients = [];

// DOM Elements
const form = document.getElementById('patientForm');
const idInput = document.getElementById('patientId');
const nameInput = document.getElementById('patientName');
const ageInput = document.getElementById('patientAge');
const diseaseInput = document.getElementById('patientDisease');
const recordsContainer = document.getElementById('patientRecords');
const messageContainer = document.getElementById('statusMessage');

/**
 * Utility function to display a status message (success/error).
 * @param {string} message The message to display.
 * @param {string} type 'success' or 'error'.
 */
function showStatusMessage(message, type) {
    messageContainer.textContent = message;
    messageContainer.className = message-container visible ${type};
    
    // Auto-hide the message after 3 seconds
    setTimeout(() => {
        messageContainer.className = 'message-container';
        messageContainer.textContent = '';
    }, 3000);
}

/**
 * Searches for a patient by ID in the global patients array.
 * @param {number} id The ID to search for.
 * @returns {object|undefined} The patient object, or undefined if not found.
 */
function findPatientById(id) {
    // Linear search is used here, as is common for small, in-memory arrays.
    return patients.find(p => p.id === id);
}

/**
 * Core Feature: Adds a new patient to the system.
 */
function addPatient() {
    // 1. Get and validate input values for Add operation
    const id = parseInt(idInput.value.trim());
    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value.trim());
    const disease = diseaseInput.value.trim();

    // Field Validation
    if (!id || !name || !age || !disease) {
        showStatusMessage("All fields (ID, Name, Age, Disease) are required to add a patient.", 'error');
        return;
    }

    if (isNaN(age) || age <= 0 || isNaN(id) || id <= 0) {
        showStatusMessage("ID and Age must be valid positive numbers.", 'error');
        return;
    }

    // 2. ID Uniqueness Validation
    if (findPatientById(id)) {
        showStatusMessage(Error: Patient with ID ${id} already exists., 'error');
        return;
    }

    // 3. Create and add the new patient object
    const newPatient = {
        id: id,
        name: name,
        age: age,
        disease: disease
    };

    patients.push(newPatient);

    // 4. Update UI and provide feedback
    showStatusMessage(Patient "${name}" (ID: ${id}) added successfully!, 'success');
    
    // Clear only the fields used for adding
    nameInput.value = '';
    ageInput.value = '';
    diseaseInput.value = '';
    idInput.value = '';
    
    displayPatients(); // Optional: show updated list
}

/**
 * Core Feature: Searches for a patient by ID and displays the result.
 */
function searchPatient() {
    const id = parseInt(idInput.value.trim());

    if (!id || isNaN(id) || id <= 0) {
        showStatusMessage("Please enter a valid Patient ID to search.", 'error');
        return;
    }

    const patient = findPatientById(id);

    // Clear previous records display before showing search result
    recordsContainer.innerHTML = '';

    if (patient) {
        showStatusMessage(Patient ID ${id} found: ${patient.name}., 'success');
        
        // Render the single found patient as a card
        recordsContainer.innerHTML = createPatientCardHTML(patient);
    } else {
        showStatusMessage(Patient with ID ${id} not found., 'error');
        
        // Show a clear message in the display area
        recordsContainer.innerHTML = '<p class="initial-message">Patient not found in records.</p>';
    }
    
    idInput.value = '';
}

/**
 * Core Feature: Deletes a patient by ID from the system.
 */
function deletePatient() {
    const id = parseInt(idInput.value.trim());

    if (!id || isNaN(id) || id <= 0) {
        showStatusMessage("Please enter a valid Patient ID to delete.", 'error');
        return;
    }

    const initialLength = patients.length;
    
    // Filter out the patient with the specified ID
    patients = patients.filter(p => p.id !== id);
    
    if (patients.length < initialLength) {
        showStatusMessage(Patient with ID ${id} deleted successfully., 'success');
        displayPatients();
    } else {
        showStatusMessage(Error: Patient with ID ${id} not found. Deletion failed., 'error');
        // If not found, redisplay the current list
        displayPatients(); 
    }
    
    idInput.value = '';
}

/**
 * Helper function to generate HTML for a single patient card.
 * @param {object} patient The patient data.
 * @returns {string} The HTML string for the card.
 */
function createPatientCardHTML(patient) {
    return `
        <div class="patient-card">
            <div><strong>ID:</strong></div> <div>${patient.id}</div>
            <div><strong>Name:</strong></div> <div>${patient.name}</div>
            <div><strong>Age:</strong></div> <div>${patient.age}</div>
            <div><strong>Disease:</strong></div> <div>${patient.disease}</div>
        </div>
    `;
}

/**
 * Core Feature: Displays all patients currently in the array.
 */
function displayPatients() {
    // Sort patients by ID for consistent display
    patients.sort((a, b) => a.id - b.id);
    
    recordsContainer.innerHTML = '';
    
    if (patients.length === 0) {
        recordsContainer.innerHTML = '<p class="initial-message">The patient record list is currently empty.</p>';
        showStatusMessage("Displayed 0 records.", 'error');
        return;
    }

    let recordsHTML = '';
    patients.forEach(patient => {
        recordsHTML += createPatientCardHTML(patient);
    });

    recordsContainer.innerHTML = recordsHTML;
    showStatusMessage(Displayed ${patients.length} patient records., 'success');
}

// Initial setup to display the empty state
window.onload = function() {
    // Optionally pre-populate for testing
    // patients.push({ id: 101, name: "Alice Smith", age: 45, disease: "Hypertension" });
    // patients.push({ id: 102, name: "Bob Johnson", age: 62, disease: "Flu" });
    displayPatients();
};