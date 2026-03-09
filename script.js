document.addEventListener('DOMContentLoaded', () => {
    const searchSection = document.getElementById('search-section');
    const resultSection = document.getElementById('result-section');
    const resultForm = document.getElementById('result-form');
    const checkBtn = document.getElementById('check-btn');
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');
    const errorMsg = document.getElementById('error-message');
    
    const backBtn = document.getElementById('back-btn');
    const downloadBtn = document.getElementById('download-btn');

    // Mock Database
    const mockData = {
        '123456': {
            dob: '2000-01-01',
            name: 'John Doe',
            course: 'B.Tech Computer Science',
            marks: [
                { subject: 'Data Structures', int: 45, ext: 90, total: 135, grade: 'A+' },
                { subject: 'Operating Systems', int: 40, ext: 85, total: 125, grade: 'A' },
                { subject: 'Computer Networks', int: 42, ext: 88, total: 130, grade: 'A' },
                { subject: 'Database Systems', int: 48, ext: 95, total: 143, grade: 'O' }
            ],
            total: '533/600',
            sgpa: '8.9',
            status: 'PASS'
        },
        '987654': {
            dob: '2001-05-15',
            name: 'Jane Smith',
            course: 'B.Sc Mathematics',
            marks: [
                { subject: 'Calculus', int: 48, ext: 95, total: 143, grade: 'O' },
                { subject: 'Algebra', int: 45, ext: 92, total: 137, grade: 'A+' },
                { subject: 'Discrete Math', int: 40, ext: 80, total: 120, grade: 'A' },
                { subject: 'Statistics', int: 46, ext: 89, total: 135, grade: 'A+' }
            ],
            total: '535/600',
            sgpa: '9.2',
            status: 'PASS'
        }
    };

    resultForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const regno = document.getElementById('regno').value.trim();
        const dob = document.getElementById('dob').value;
        
        // Hide previous errors
        errorMsg.classList.add('hidden');
        
        // UI Loading state
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        checkBtn.disabled = true;

        // Simulate network request
        setTimeout(() => {
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
            checkBtn.disabled = false;

            const studentData = mockData[regno];
            
            if (studentData && studentData.dob === dob) {
                // Populate Result Card
                populateResultCard(regno, studentData);
                
                // Transition UI
                searchSection.classList.add('hidden');
                searchSection.classList.remove('fade-in');
                
                resultSection.classList.remove('hidden');
                resultSection.classList.add('fade-in');
            } else {
                errorMsg.classList.remove('hidden');
            }
        }, 1200);
    });

    backBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        resultSection.classList.remove('fade-in');
        
        searchSection.classList.remove('hidden');
        searchSection.classList.add('fade-in');
        
        // Clear form
        resultForm.reset();
    });

    downloadBtn.addEventListener('click', () => {
        const element = document.getElementById('printable-area');
        
        // Optional Configuration for PDF
        const opt = {
            margin:       10,
            filename:     'Student_Result.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Disable button during generation
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = 'Generating PDF...';
        downloadBtn.disabled = true;

        html2pdf().set(opt).from(element).save().then(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }).catch(err => {
            console.error('PDF generation error:', err);
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
            // Fallback to window.print if pdf generation fails
            window.print();
        });
    });

    function populateResultCard(regno, data) {
        document.getElementById('res-name').textContent = data.name;
        document.getElementById('res-regno').textContent = regno;
        document.getElementById('res-course').textContent = data.course;
        
        // Format DOB for display
        const dateObj = new Date(data.dob);
        document.getElementById('res-dob').textContent = dateObj.toLocaleDateString('en-GB');

        const tbody = document.getElementById('marks-body');
        tbody.innerHTML = '';
        
        data.marks.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.subject}</td>
                <td>${item.int}</td>
                <td>${item.ext}</td>
                <td><strong>${item.total}</strong></td>
                <td>${item.grade}</td>
            `;
            tbody.appendChild(tr);
        });

        document.getElementById('res-total').textContent = data.total;
        document.getElementById('res-sgpa').textContent = data.sgpa;
        
        const statusEl = document.getElementById('res-status');
        statusEl.textContent = data.status;
        if (data.status === 'PASS') {
            statusEl.className = 'status-pass';
        } else {
            statusEl.className = 'status-fail';
        }
    }
});
