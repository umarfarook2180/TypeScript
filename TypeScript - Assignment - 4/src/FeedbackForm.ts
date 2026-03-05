import { Feedback, Category, FeedbackList } from "./types";

// GLOBAL STATE
export const feedbacks: FeedbackList = JSON.parse(localStorage.getItem('feedbacks') || '[]');


export function handleFormSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const messageContainer = document.getElementById('form-message') as HTMLDivElement;

    // 1. Safe DOM Extraction
    const nameInput = document.getElementById('customer-name') as HTMLInputElement;
    const emailInput = document.getElementById('customer-email') as HTMLInputElement;
    const ratingInput = document.getElementById('rating') as HTMLInputElement;
    const categoryInput = document.getElementById('category') as HTMLSelectElement;
    const commentsInput = document.getElementById('comments') as HTMLTextAreaElement;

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
    const newFeedback: Feedback = {
        id: Date.now(),
        customerName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        rating: ratingValue,
        category: categoryInput.value as Category,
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

function showError(element: HTMLElement, message: string): void {
    element.textContent = message;
    element.className = 'message error';
}