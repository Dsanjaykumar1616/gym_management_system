const API_URL = 'http://localhost:3000/api';

// Generic Fetch Function
async function apiRequest(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };
    if (body) {
        options.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'API Request Failed');
        }
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        alert(`Error: ${error.message}`);
        throw error;
    }
}

// Form Submission Handler
async function handleFormSubmit(event, endpoint, buildDataFn, loadDataFn, isUpdate = false, id = null) {
    event.preventDefault();
    const data = buildDataFn(event.target);

    try {
        if (isUpdate && id) {
            await apiRequest(`${endpoint}/${id}`, 'PUT', data);
            alert('Record updated successfully!');
        } else {
            await apiRequest(endpoint, 'POST', data);
            alert('Record added successfully!');
        }
        event.target.reset();
        await loadDataFn();

        // Reset the form mode if it was editing
        const submitBtn = event.target.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = 'Add Record';
        event.target.removeAttribute('data-edit-id');

    } catch (error) {
        // Error already handled in apiRequest
    }
}

// Delete Record Handling
async function deleteRecord(endpoint, id, loadDataFn) {
    if (confirm('Are you sure you want to delete this record?')) {
        try {
            await apiRequest(`${endpoint}/${id}`, 'DELETE');
            alert('Record deleted successfully');
            await loadDataFn();
        } catch (error) {
            // Handled
        }
    }
}

// Utility to populate a form for editing
function populateForm(formId, data) {
    const form = document.getElementById(formId);
    if (!form) return;

    for (const key in data) {
        const input = form.elements[key];
        if (input) {
            if (input.type === 'date' && data[key]) {
                // Format YYYY-MM-DD
                input.value = new Date(data[key]).toISOString().split('T')[0];
            } else {
                input.value = data[key];
            }
        }
    }

    // Check for primary key and set form mode to update
    let primaryKeyVal = null;
    const pkCandidates = ['MEMBER_ID', 'TRAINER_ID', 'PAYMENT_ID', 'ATTENDANCE_ID', 'WORKOUT_ID', 'EQUIPMENT_ID',
        'Member_ID', 'Trainer_ID', 'Payment_ID', 'Attendance_ID', 'Workout_ID', 'Equipment_ID'];
    for (const pk of pkCandidates) {
        if (data[pk] !== undefined) {
            primaryKeyVal = data[pk];
            break;
        }
    }

    if (primaryKeyVal) {
        form.setAttribute('data-edit-id', primaryKeyVal);
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = 'Update Record';
    }
}


// Check if JS is connected
console.log("Frontend JS Loaded ✅");

// Example: Fetch members from backend
async function loadMembers() {
    try {
        const res = await fetch("http://localhost:3000/api/members");
        const data = await res.json();

        console.log("Members Data:", data);

        // Show in UI
        const container = document.getElementById("data");
        container.innerHTML = "";

        data.forEach(member => {
            const div = document.createElement("div");
            div.innerHTML = `
                <p><b>${member.name}</b> - ${member.age}</p>
            `;
            container.appendChild(div);
        });

    } catch (err) {
        console.error("Error:", err);
    }
}

// Call function
loadMembers();