//sorting function
let dir =true
let currentPage = 1;            
let rowsPerPage = 5; 

//sorting function
function sortTable(column) {
    let table = document.getElementById("studentTable");
    let rows = [...table.rows].slice(1);

    rows.sort((a, b) => {
        let A = a.cells[column].innerText.toLowerCase();
        let B = b.cells[column].innerText.toLowerCase();

        // convert to number only if numeric
        A = isNaN(A) ? A : Number(A);
        B = isNaN(B) ? B : Number(B);

        return dir ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
    });

    dir = !dir;
    rows.forEach(r => table.appendChild(r));
}

//searching function
function searchTable() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let table = document.getElementById("studentTable");
    let rows = [...table.getElementsByTagName("tr")]; // convert to array

    if (input.length === 0) {
        rows.forEach(row => row.style.display = ""); 
        displayPage(1); 
        return;
    }
    for (let i = 1; i < rows.length; i++) {
        let rowText = rows[i].innerText.toLowerCase();
        rows[i].style.display = rowText.includes(input) ? "" : "none";
    }
}

//drop down selection 
function changeRowsPerPage() {
    rowsPerPage = Number(document.getElementById("rowsPerPageSelect").value);
    displayPage(1);
}

// Show only the rows that belong to the selected page
function displayPage(page) {
    const allRows = [...document.querySelectorAll("#studentTable tr")].slice(1); // skip header
    
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    // Show rows for this page, hide the rest
    allRows.forEach((row, i) => {
        row.style.display = (i >= start && i < end) ? "" : "none";
    });
    currentPage = page;
    renderPagination(allRows.length);
}

// Create pagination buttons
function renderPagination(totalRows) {
    const totalPages = Math.ceil(totalRows / rowsPerPage);
    const container = document.getElementById("pagination");

    container.innerHTML = ""; 

    // Previous
    container.appendChild(makeButton("Previous", currentPage > 1, () => displayPage(currentPage - 1)));
    for (let i = 1; i <= totalPages; i++) {
        container.appendChild(makeButton(i, true, () => displayPage(i), i === currentPage));
    }
    container.appendChild(makeButton("Next", currentPage < totalPages, () => displayPage(currentPage + 1)));
}

//button common function
function makeButton(text, enabled, onClick, active = false) {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.disabled = !enabled;     
    btn.onclick = onClick;

    if (active) btn.classList.add("active");

    return btn;
}

// window.onload = () => displayPage(1);
document.addEventListener("DOMContentLoaded", () => {
    displayPage(1);
});
