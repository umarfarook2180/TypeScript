// ... [Previous getAverageRating, groupByCategory, etc. remain the same] ...
export function getAverageRating(feedbacks) {
    if (feedbacks.length === 0)
        return 0;
    const total = feedbacks.reduce((sum, item) => sum + item.rating, 0);
    return parseFloat((total / feedbacks.length).toFixed(1));
}
export function groupByCategory(feedbacks) {
    const initialCounts = { "UI": 0, "Performance": 0, "Features": 0, "Support": 0 };
    return feedbacks.reduce((acc, item) => {
        acc[item.category]++;
        return acc;
    }, initialCounts);
}
export function searchByKeyword(feedbacks, keyword) {
    const lower = keyword.toLowerCase();
    return feedbacks.filter(f => f.comments.toLowerCase().includes(lower) || f.customerName.toLowerCase().includes(lower));
}
export function filterByRating(feedbacks, minRating) {
    return minRating === 0 ? feedbacks : feedbacks.filter(f => f.rating === minRating);
}
/**
 * NEW: Sorts feedback based on the selected criteria.
 * Satisfies Bonus: Dynamic Sorting
 */
export function sortFeedbacks(feedbacks, criteria) {
    // Create a copy to avoid mutating the original array
    const sorted = [...feedbacks];
    if (criteria === 'date') {
        // Newest first
        return sorted.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
    }
    else {
        // Highest rating first
        return sorted.sort((a, b) => b.rating - a.rating);
    }
}
