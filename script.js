alert("Welcome!! \nto my JavaScript Assignment: 04 (14-16)")
// Function to switch visible sections
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.problem-section');
    sections.forEach(sec => sec.style.display = 'none');
    
    // Show selected section
    document.getElementById(sectionId).style.display = 'block';
}

// Global Colors Array for Task 9
let colors = ["Red", "Green", "Blue"];

// =======================
// TASK 1-6: BASICS
// =======================
function runBasics() {
    let literalArr = [];
    let objArr = new Array();
    let strArr = ["Apple", "Mango"];
    let numArr = [10, 20, 30];
    let boolArr = [true, false];
    let mixedArr = ["Ali", 25, true];

    document.getElementById('basicsResult').innerHTML = `
        <br>1. Literal Array created.
        <br>2. Object Array created.
        <br>3. String Array: [${strArr}]
        <br>4. Number Array: [${numArr}]
        <br>5. Boolean Array: [${boolArr}]
        <br>6. Mixed Array: ["Ali", 25, true]
    `;
}

// =======================
// TASK 7: QUALIFICATIONS
// =======================
function runQual() {
    let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
    let html = "<ol>";
    
    qualifications.forEach(q => {
        html += `<li>${q}</li>`;
    });
    html += "</ol>";

    document.getElementById('qualResult').innerHTML = html;
}

// =======================
// TASK 8: SCORES
// =======================
function runScores() {
    let students = ["Michael", "John", "Tony"];
    let scores = [320, 230, 480];
    let total = 500;
    let html = "";

    for(let i=0; i<students.length; i++) {
        let per = (scores[i] / total) * 100;
        html += `<p>Score of <b>${students[i]}</b> is ${scores[i]}. Percentage: ${per}%</p>`;
    }
    document.getElementById('scoresResult').innerHTML = html;
}

// =======================
// TASK 9: COLORS MANAGER
// =======================
// Helper to update display
function updateColorDisplay() {
    document.getElementById('colorDisplay').innerText = colors.join(", ");
}

// Initial display
updateColorDisplay();

function addColor(pos) {
    let val = document.getElementById('colorInput').value;
    if(!val) { alert("Please enter a color name"); return; }
    
    if(pos === 'start') colors.unshift(val);
    if(pos === 'end') colors.push(val);
    
    updateColorDisplay();
}

function removeColor(pos) {
    if(pos === 'start') colors.shift();
    if(pos === 'end') colors.pop();
    updateColorDisplay();
}

function addAtIndex() {
    let val = document.getElementById('colorInput').value;
    let idx = parseInt(document.getElementById('indexInput').value);
    
    if(!val || isNaN(idx)) { alert("Enter Color and Index"); return; }
    
    colors.splice(idx, 0, val);
    updateColorDisplay();
}

function deleteAtIndex() {
    let idx = parseInt(document.getElementById('indexInput').value); // Index
    // For simplicity, we can use the same input for 'Count' or default to 1
    // The prompt asks for index AND count. We will use the input as Index and delete 1 for now,
    // or you can add another input. Let's delete 1 by default.
    let count = prompt("How many colors to delete?", "1");
    
    if(isNaN(idx)) { alert("Enter Index"); return; }
    
    colors.splice(idx, parseInt(count));
    updateColorDisplay();
}

// =======================
// TASK 10: SORTING
// =======================
function runSort() {
    let scores = [320, 230, 480, 120];
    let original = [...scores]; // copy
    scores.sort((a,b) => a - b);
    
    document.getElementById('sortResult').innerHTML = `
        Original: ${original.join(", ")} <br>
        Sorted: ${scores.join(", ")}
    `;
}

// =======================
// TASK 11: CITIES
// =======================
function runCities() {
    let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
    let selected = cities.slice(2, 4); // Copying Islamabad, Quetta
    
    document.getElementById('citiesResult').innerHTML = `
        Cities: ${cities.join(", ")} <br><br>
        Selected (Slice 2-4): <b>${selected.join(", ")}</b>
    `;
}

// =======================
// TASK 12: JOIN
// =======================
function runJoin() {
    let arr = ["This", "is", "my", "cat"];
    let str = arr.join(" ");
    document.getElementById('joinResult').innerHTML = `
        Array: [${arr}] <br>
        String: <b>${str}</b>
    `;
}

// =======================
// TASK 13: FIFO
// =======================
function runFIFO() {
    let queue = ["Keyboard", "Mouse", "Printer", "Monitor"];
    let html = `Start Queue: [${queue}] <br><br>`;
    
    // Simulate removing all
    let len = queue.length;
    for(let i=0; i<len; i++) {
        html += `Out: ${queue.shift()} <br>`;
    }
    
    document.getElementById('fifoResult').innerHTML = html;
}

// =======================
// TASK 14: LIFO
// =======================
function runLIFO() {
    let stack = ["Keyboard", "Mouse", "Printer", "Monitor"];
    let html = `Start Stack: [${stack}] <br><br>`;
    
    // Simulate removing all
    let len = stack.length;
    for(let i=0; i<len; i++) {
        html += `Out: ${stack.pop()} <br>`;
    }
    
    document.getElementById('lifoResult').innerHTML = html;
}

// =======================
// TASK 15: PHONES
// =======================
function runPhones() {
    let phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
    
    let html = `<select>`;
    phones.forEach(p => {
        html += `<option>${p}</option>`;
    });
    html += `</select>`;
    
    document.getElementById('phonesResult').innerHTML = html;
}
