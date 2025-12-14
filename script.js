document.addEventListener('DOMContentLoaded', () => {
    
    // --- NAVIGATION LOGIC ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and sections
            navButtons.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show target section
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- LIBRARY SYSTEM LOGIC ---
    // Data based on your Schema PDF (Book Entity)
    const libraryData = [
        { id: 101, title: "Enterprise Architecture Strategy", author: "Ross, Weill", cat: "IT", status: "Available" },
        { id: 102, title: "Information Systems Basics", author: "Stair, Reynolds", cat: "IT", status: "Borrowed" },
        { id: 103, title: "Modern Database Management", author: "Hoffer", cat: "CS", status: "Available" },
        { id: 104, title: "System Analysis and Design", author: "Kendall", cat: "CS", status: "Available" },
        { id: 105, title: "Network Fundamentals", author: "Cisco Press", cat: "IT", status: "Borrowed" }
    ];

    const libraryTableBody = document.getElementById('libraryTableBody');
    const searchInput = document.getElementById('bookSearch');

    function renderBooks(books) {
        libraryTableBody.innerHTML = ''; // Clear table
        books.forEach(book => {
            const isAvailable = book.status === 'Available';
            const badgeClass = isAvailable ? 'success' : 'danger';
            
            // Feature: Borrower Slip Generation Button
            const actionHtml = isAvailable 
                ? `<button class="save-btn" style="background-color: var(--secondary-color)" onclick="borrowBook('${book.title}')">Borrow</button>` 
                : `<span style="font-size:0.8rem; color:#e74c3c">Due: 12/20</span>`;

            const row = `
                <tr>
                    <td>${book.id}</td>
                    <td><strong>${book.title}</strong></td>
                    <td>${book.author}</td>
                    <td>${book.cat}</td>
                    <td><span class="badge ${badgeClass}">${book.status}</span></td>
                    <td>${actionHtml}</td>
                </tr>
            `;
            libraryTableBody.insertAdjacentHTML('beforeend', row);
        });
    }

    // Initial Render
    renderBooks(libraryData);

    // Search Feature
    searchInput.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = libraryData.filter(book => 
            book.title.toLowerCase().includes(term) || 
            book.author.toLowerCase().includes(term) ||
            book.cat.toLowerCase().includes(term)
        );
        renderBooks(filtered);
    });

    // Expose borrow function to window so HTML can call it
    window.borrowBook = (title) => {
        // Feature: Student Verification Module Simulation
        const studentId = prompt("Enter Student ID to verify eligibility:");
        if(studentId) {
            alert(`Generating Borrower Slip for: "${title}"...\nStudent Verified.\nSlip Sent to Printer.`);
        }
    };


    // --- ENROLLMENT SYSTEM LOGIC ---
    const enrollmentForm = document.getElementById('enrollmentForm');
    const applicantTable = document.getElementById('applicantTableBody');

    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop actual page reload

        const name = document.getElementById('sName').value;
        const level = document.getElementById('sLevel').value;

        // Create new row
        const newRow = `
            <tr>
                <td>APP-${Math.floor(Math.random() * 9000) + 1000}</td>
                <td>${name} (${level})</td>
                <td>Uploaded</td>
                <td><span class="badge warning">Pending Review</span></td>
            </tr>
        `;

        // Add to table
        applicantTable.insertAdjacentHTML('afterbegin', newRow);
        
        // Reset form
        enrollmentForm.reset();
        alert("Application Submitted! Status set to Pending Verification.");
    });


    // --- GRADE SYSTEM LOGIC ---
    window.submitGrades = () => {
        // Feature: Grade Verification and Validation System
        const confirmSubmission = confirm("Are you sure you want to submit? This will encrypt the grade sheet and send it to the Registrar.");
        if(confirmSubmission) {
            alert("Grades successfully submitted to the Registrar's Validation Queue.");
        }
    };

    // Simple save button interaction for grades
    const saveBtns = document.querySelectorAll('.save-btn');
    saveBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.innerText;
            this.innerText = "Saved!";
            this.style.backgroundColor = "#27ae60";
            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = ""; // reset
            }, 1000);
        });
    });

});