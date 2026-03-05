// GLOBAL STATE
export const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
export function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const messageContainer = document.getElementById('form-message');
    // 1. Safe DOM Extraction
    const nameInput = document.getElementById('customer-name');
    const emailInput = document.getElementById('customer-email');
    const ratingInput = document.getElementById('rating');
    const categoryInput = document.getElementById('category');
    const commentsInput = document.getElementById('comments');
    // Reset messages
    messageContainer.textContent = '';
    messageContainer.className = '';
    // 2. Validation Logic
    if (!nameInput.value || !emailInput.value || !ratingInput.value || !categoryInput.value) {
        showError(messageContainer, "All fields are required.");
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        showError(messageContainer, "Please enter a valid email address.");
        return;
    }
    const ratingValue = parseInt(ratingInput.value, 10);
    if (isNaN(ratingValue) || ratingValue < 1 || ratingValue > 5) {
        showError(messageContainer, "Rating must be a number between 1 and 5.");
        return;
    }
    // 3. Construct Object
    const newFeedback = {
        id: Date.now(),
        customerName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        rating: ratingValue,
        category: categoryInput.value,
        comments: commentsInput.value.trim(),
        submittedAt: new Date()
    };
    // 4. Update State & Storage
    feedbacks.push(newFeedback);
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    // 5. Reset Form & Show Success
    form.reset();
    messageContainer.textContent = "Feedback submitted successfully!";
    messageContainer.className = 'message success';
    // Auto-hide success message
    setTimeout(() => {
        messageContainer.textContent = '';
        messageContainer.className = '';
    }, 3000);
}
function showError(element, message) {
    element.textContent = message;
    element.className = 'message error';
}
