import { handleFormSubmit, feedbacks } from "./FeedbackForm.js";
import { renderMetrics, renderFeedbackList } from "./FeedbackUI.js";
import { searchByKeyword, filterByRating, sortFeedbacks } from "./FeedbackAnalytics.js";

let currentFilters = {
    keyword: '',
    minRating: 0,
    sortBy: 'date' as 'date' | 'rating'
};

/**
 * Re-runs filtering logic and updates ONLY the list.
 * Global metrics remain untouched.
 */
function refreshList() {
    // Start with all data, then drill down
    let result = searchByKeyword(feedbacks, currentFilters.keyword);
    result = filterByRating(result, currentFilters.minRating);
    result = sortFeedbacks(result, currentFilters.sortBy);
    
    renderFeedbackList(result);
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Render: Metrics AND List
    renderMetrics(feedbacks); 
    refreshList();

    // 2. Form Submission
    const form = document.getElementById('feedback-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => {
        handleFormSubmit(e);
        
        // Update Metrics (because total count changed) AND List
        renderMetrics(feedbacks);
        refreshList();
    });

    // 3. Search (Only updates List)
    const searchInput = document.getElementById('search-input') as HTMLInputElement;
    searchInput.addEventListener('input', (e) => {
        currentFilters.keyword = (e.target as HTMLInputElement).value;
        refreshList();
    });

    // 4. Rating Filters (Only updates List)
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget as HTMLButtonElement;
            
            filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
            filterBtns.forEach(b => b.classList.remove('active')); // Ensure visual toggle
            target.setAttribute('aria-pressed', 'true');
            target.classList.add('active');

            currentFilters.minRating = parseInt(target.dataset.rating || '0');
            refreshList();
        });
    });

    // 5. Sorting (Only updates List)
    const sortSelect = document.getElementById('sort-select') as HTMLSelectElement;
    sortSelect.addEventListener('change', (e) => {
        currentFilters.sortBy = (e.target as HTMLSelectElement).value as 'date' | 'rating';
        refreshList();
    });
});