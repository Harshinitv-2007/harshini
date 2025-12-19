document.getElementById('applicationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Get Form Values
    const name = document.getElementById('customerName').value;
    const salary = parseInt(document.getElementById('annualSalary').value);
    const age = parseInt(document.getElementById('customerAge').value);
    const approvalMessageDiv = document.getElementById('approvalMessage');
    const cardDetailsSection = document.getElementById('cardDetailsSection');

    // Reset previous messages/sections
    approvalMessageDiv.classList.add('d-none');
    cardDetailsSection.classList.add('d-none');
    let approvalStatus = false;
    let limit = 0;
    let message = "";

    // 2. Issuance/Denial Logic
    const MIN_SALARY = 50000;
    const PREMIUM_SALARY = 100000;
    const MIN_AGE = 18;

    if (age < MIN_AGE) {
        message = `Application DENIED: Applicant must be at least ${MIN_AGE} years old.`;
        approvalMessageDiv.className = 'mt-3 alert alert-danger';
    } else if (salary < MIN_SALARY) {
        message = `Application DENIED: Minimum annual salary of $${MIN_SALARY.toLocaleString()} required.`;
        approvalMessageDiv.className = 'mt-3 alert alert-danger';
    } else {
        // Application Approved
        approvalStatus = true;
        approvalMessageDiv.className = 'mt-3 alert alert-success';

        if (salary >= PREMIUM_SALARY) {
            limit = 15000;
            message = "Application APPROVED! You qualify for a **Premium** Credit Card with a limit of $" + limit.toLocaleString() + ".";
        } else { // 50000 <= salary < 100000
            limit = 5000;
            message = "Application APPROVED! You qualify for a **Standard** Credit Card with a limit of $" + limit.toLocaleString() + ".";
        }

        // 3. Display Card Details
        document.getElementById('cardHolderName').textContent = name.toUpperCase();
        document.getElementById('cardLimit').textContent = '$' + limit.toLocaleString();
        document.getElementById('cardNumber').textContent = generateCardNumber();
        document.getElementById('cardExpiry').textContent = generateExpiryDate();
        
        cardDetailsSection.classList.remove('d-none');
    }

    // 4. Display Approval/Denial Message
    approvalMessageDiv.innerHTML = message;
    approvalMessageDiv.classList.remove('d-none');
});

// Helper function to generate a fake card number (simulating an API response)
function generateCardNumber() {
    // Generates a 16-digit number, masking the first 12 digits
    let digits = '';
    for (let i = 0; i < 16; i++) {
        digits += Math.floor(Math.random() * 10);
    }
    const masked = '**** **** **** ' + digits.substring(12, 16);
    return masked;
}

// Helper function to generate a fake expiry date (current month + 5 years)
function generateExpiryDate() {
    const today = new Date();
    const futureYear = today.getFullYear() % 100 + 5; // e.g., 2025 -> 25 + 5 = 30
    const month = (today.getMonth() + 2).toString().padStart(2, '0'); // Next month
    return `${month}/${futureYear}`;
}

// Function to handle card services (simulating service interaction)
function showService(serviceName) {
    const outputDiv = document.getElementById('serviceOutput');
    let message = "";

    if (serviceName === 'View Statement') {
        const balance = (Math.random() * 1000).toFixed(2); // Random balance
        message = `**${serviceName}**: Your current outstanding balance is **$${balance}**. The last payment of $100 was made on 10-12-2025.`;
    } else if (serviceName === 'Block/Unblock') {
        message = `**${serviceName}**: Your card status has been successfully toggled. Please check your email for confirmation.`;
    } else if (serviceName === 'Limit Increase') {
        message = `**${serviceName}**: Your request for a limit increase has been submitted and is under review. You will receive an update in 24 hours.`;
    }
    
    outputDiv.innerHTML = message;
    outputDiv.classList.remove('d-none');
}