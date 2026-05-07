// Grade to Point Mapping
const gradePoints = {
    "A": 4.0, "A-": 3.7,
    "B+": 3.3, "B": 3.0, "B-": 2.7,
    "C+": 2.3, "C": 2.0, "C-": 1.7,
    "D+": 1.3, "D": 1.0, "F": 0.0
};

const courseList = document.getElementById('course-list');
const addBtn = document.getElementById('add-course');
const calcBtn = document.getElementById('calculate-btn');
const resetBtn = document.getElementById('reset-btn');
const resultContainer = document.getElementById('result-container');
const gpaValue = document.getElementById('gpa-value');
const statsText = document.getElementById('stats-text');

// Function to create a new course row
function createCourseRow() {
    const tr = document.createElement('tr');

    tr.innerHTML = `
        <td>
            <select class="grade-input">
                <option value="4.0">A</option>
                <option value="3.7">A-</option>
                <option value="3.3">B+</option>
                <option value="3.0">B</option>
                <option value="2.7">B-</option>
                <option value="2.3">C+</option>
                <option value="2.0">C</option>
                <option value="1.7">C-</option>
                <option value="1.3">D+</option>
                <option value="1.0">D</option>
                <option value="0.0">F</option>
            </select>
        </td>
        <td>
            <input type="number" class="credit-input" placeholder="e.g. 3" min="0" step="0.5">
        </td>
        <td>
            <button class="remove-btn">&times;</button>
        </td>
    `;

    // Add event listener to remove button
    tr.querySelector('.remove-btn').addEventListener('click', () => {
        tr.remove();
    });

    courseList.appendChild(tr);
}

// Calculate GPA Logic
function calculateGPA() {
    const grades = document.querySelectorAll('.grade-input');
    const credits = document.querySelectorAll('.credit-input');

    let totalPoints = 0;
    let totalCredits = 0;
    let hasError = false;

    for (let i = 0; i < grades.length; i++) {
        const grade = parseFloat(grades[i].value);
        const credit = parseFloat(credits[i].value);

        if (isNaN(credit) || credit <= 0) {
            hasError = true;
            break;
        }

        totalPoints += (grade * credit);
        totalCredits += credit;
    }

    if (hasError || totalCredits === 0) {
        alert("Please enter valid credit hours for all courses.");
        return;
    }

    const finalGPA = (totalPoints / totalCredits).toFixed(2);

    // Display Result
    gpaValue.innerText = finalGPA;
    statsText.innerText = `Based on ${totalCredits} total credit hours`;
    resultContainer.classList.remove('hidden');
    
    // Color coding GPA
    if (finalGPA >= 3.5) gpaValue.style.color = "var(--success)";
    else if (finalGPA >= 2.0) gpaValue.style.color = "#eab308"; // Yellow
    else gpaValue.style.color = "var(--danger)";
}

// Reset everything
function resetAll() {
    courseList.innerHTML = '';
    createCourseRow(); // Start with one empty row
    resultContainer.classList.add('hidden');
}

// Event Listeners
addBtn.addEventListener('click', createCourseRow);
calcBtn.addEventListener('click', calculateGPA);
resetBtn.addEventListener('click', resetAll);

// Initialize with one row
createCourseRow();
