import { getAverageRating, groupByCategory } from "./FeedbackAnalytics.js";
/**
 * Renders ONLY the global metrics (KPIs).
 * Must be called with the FULL dataset.
 */
export function renderMetrics(allFeedbacks) {
    const totalElement = document.getElementById('total-reviews');
    const averageElement = document.getElementById('average-rating');
    const categoryContainer = document.getElementById('category-breakdown');
    // 1. Update Global KPIs
    totalElement.textContent = allFeedbacks.length.toString();
    averageElement.textContent = getAverageRating(allFeedbacks).toString();
    // 2. Render Category Pills
    const categories = groupByCategory(allFeedbacks);
    categoryContainer.innerHTML = Object.entries(categories)
        .map(([cat, count]) => `
            <div class="stat-pill category-${cat.toLowerCase()}" aria-label="${count} feedbacks in ${cat}">
                <span class="stat-label">${cat}</span>
                <span class="stat-count">${count}</span>
            </div>
        `).join('');
}
/**
 * Renders ONLY the feedback list.
 * Must be called with the FILTERED dataset.
 */
export function renderFeedbackList(feedbacks) {
    const listContainer = document.getElementById('feedback-list');
    listContainer.innerHTML = '';
    if (feedbacks.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state" role="status">
                <p>No feedback found matching your criteria.</p>
            </div>`;
        return;
    }
    feedbacks.forEach(feedback => {
        const card = document.createElement('article');
        card.className = 'feedback-card';
        card.setAttribute('aria-labelledby', `feedback-${feedback.id}`);
        // Generate first letter for Avatar
        const initial = feedback.customerName.charAt(0).toUpperCase();
        // New Card Layout
        card.innerHTML = `
            <div class="card-top">
                <div class="user-profile">
                    <div class="avatar">${initial}</div>
                    <div class="user-info">
                        <span class="author">${feedback.customerName}</span>
                        <span class="date">${new Date(feedback.submittedAt).toLocaleDateString()}</span>
                    </div>
                </div>
                <span class="badge category-${feedback.category.toLowerCase()}">${feedback.category}</span>
            </div>
            
            <div class="rating-row" aria-label="Rating: ${feedback.rating} out of 5">
                ${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)}
            </div>

            <p class="comment">"${feedback.comments}"</p>
        `;
        listContainer.appendChild(card);
    });
}
