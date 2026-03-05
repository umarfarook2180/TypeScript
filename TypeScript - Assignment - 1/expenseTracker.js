export var Category;
(function (Category) {
    Category["Travel"] = "Travel";
    Category["Food"] = "Food";
    Category["Supplies"] = "Supplies";
    Category["Other"] = "Other";
})(Category || (Category = {}));
// 3) Sample data 
export const expenses = [
    { id: 1, description: 'Flight to Mumbai', amount: 18500, category: Category.Travel, reimbursed: true, date: new Date('2026-01-12') },
    { id: 2, description: 'Hotel stay (2 nights)', amount: 9200, category: Category.Travel, reimbursed: false, date: new Date('2026-01-13') },
    { id: 3, description: 'Team lunch', amount: 2400, category: Category.Food, reimbursed: true, date: new Date('2026-01-20') },
    { id: 4, description: 'Printer paper (A4)', amount: 780, category: Category.Supplies, reimbursed: false, date: new Date('2026-02-01') },
    { id: 5, description: 'Cab from airport', amount: 850, category: Category.Travel, reimbursed: true, date: new Date('2026-02-02') }
];
// 4) Core functions
export function getTotal(list) {
    return list.reduce((sum, e) => sum + e.amount, 0);
}
export function getByCategory(list, category) {
    return list.filter(e => e.category === category);
}
export function getReimbursedStats(list) {
    const reimbursed = list.filter(e => e.reimbursed).length;
    return { reimbursed, notReimbursed: list.length - reimbursed };
}
export function filterByMonth(list, year, month) {
    return list.filter(e => e.date.getFullYear() === year && (e.date.getMonth() + 1) === month);
}
// 5) Runtime validator 
export function isValidExpense(expense) {
    if (typeof expense !== 'object' || expense === null)
        return false;
    const e = expense;
    const hasId = typeof e.id === 'number' && Number.isFinite(e.id);
    const hasDesc = typeof e.description === 'string' && e.description.trim().length > 0;
    const hasAmount = typeof e.amount === 'number' && Number.isFinite(e.amount) && e.amount >= 0;
    const hasCategory = Object.values(Category).includes(e.category);
    const hasReimbursed = typeof e.reimbursed === 'boolean';
    const hasDate = e.date instanceof Date && !Number.isNaN(e.date.getTime());
    return hasId && hasDesc && hasAmount && hasCategory && hasReimbursed && hasDate;
}
// 6) Utilities
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export function formatExpense(e) {
    const d = e.date instanceof Date ? e.date : new Date(e.date);
    return `${e.id}. ${e.description} on ${d.toISOString().substring(0, 10)} [${e.category}] — ${currency.format(e.amount)} : ${e.reimbursed ? 'Reimbursed' : 'Pending'}`;
}
// 7) Rendering : KPIs only here — lists are driven by filters
function renderKPIs(list) {
    const $ = (sel) => document.querySelector(sel);
    const totalEl = $('#kpi-total');
    const reimbEl = $('#kpi-reimbursed');
    const pendingEl = $('#kpi-pending');
    if (totalEl)
        totalEl.textContent = currency.format(getTotal(list));
    const stats = getReimbursedStats(list);
    if (reimbEl)
        reimbEl.textContent = String(stats.reimbursed);
    if (pendingEl)
        pendingEl.textContent = String(stats.notReimbursed);
}
function renderDemo() {
    const list = expenses;
    // Console summary (nice for debugging)
    console.group('Expense Tracker Summary');
    console.log('Total amount:', currency.format(getTotal(list)));
    console.log('Reimbursed stats:', getReimbursedStats(list));
    console.groupEnd();
    // KPIs only
    renderKPIs(list);
}
// 8) Filters UI rendering
function renderFilters() {
    const $ = (sel) => document.querySelector(sel);
    const filteredList = $('#filtered-list');
    const catSel = $('#filter-category');
    const yearInput = $('#filter-year');
    const monthInput = $('#filter-month');
    if (!filteredList)
        return;
    let list = expenses;
    // Category (optional)
    const catVal = (catSel?.value || '');
    if (catVal)
        list = getByCategory(list, catVal);
    // Year/Month (optional)
    const year = yearInput?.value ? Number(yearInput.value) : NaN;
    const month = monthInput?.value ? Number(monthInput.value) : NaN;
    if (Number.isFinite(year) && Number.isFinite(month) && month >= 1 && month <= 12) {
        list = filterByMonth(list, year, month);
    }
    // --- Console logging for filtered results ---
    console.groupCollapsed(`Filtered Results (${list.length})` +
        (catVal ? ` | Category: ${catVal}` : '') +
        (Number.isFinite(year) ? ` | Year: ${year}` : '') +
        (Number.isFinite(month) ? ` | Month: ${month}` : ''));
    console.table(list.map(e => ({
        id: e.id,
        description: e.description,
        amountINR: currency.format(e.amount),
        category: e.category,
        reimbursed: e.reimbursed ? 'Yes' : 'Pending',
        date: (e.date instanceof Date ? e.date : new Date(e.date)).toISOString().slice(0, 10)
    })));
    console.groupEnd();
    filteredList.innerHTML = list.map(e => `<li>${formatExpense(e)}</li>`).join('');
}
// 9) Add Expense form wiring
function setupAddForm() {
    const $ = (sel) => document.querySelector(sel);
    const form = $('#add-form');
    const msg = $('#add-msg');
    if (!form)
        return;
    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const desc = document.getElementById('desc').value.trim();
        const amount = Number(document.getElementById('amount').value);
        const categoryStr = document.getElementById('category').value;
        const dateStr = document.getElementById('date').value;
        const reimbursedEl = document.getElementById('reimbursedFlag');
        const reimbursed = !!(reimbursedEl && reimbursedEl.checked);
        if (!desc) {
            if (msg)
                msg.textContent = 'Please enter a description.';
            return;
        }
        if (!Number.isFinite(amount) || amount < 0) {
            if (msg)
                msg.textContent = 'Please enter a valid non-negative amount.';
            return;
        }
        if (!categoryStr || !(categoryStr in Category)) {
            if (msg)
                msg.textContent = 'Please select a category.';
            return;
        }
        if (!dateStr) {
            if (msg)
                msg.textContent = 'Please pick a date.';
            return;
        }
        // Candidate with proper types at the edges
        const candidate = {
            id: Math.max(0, ...expenses.map(e => e.id)) + 1,
            description: desc,
            amount,
            category: Category[categoryStr],
            reimbursed,
            date: new Date(dateStr)
        };
        if (!isValidExpense(candidate)) {
            if (msg)
                msg.textContent = 'Invalid expense. Please check inputs.';
            return;
        }
        const normalized = candidate;
        expenses.push(normalized);
        // Refresh KPIs + filtered view
        renderDemo();
        renderFilters();
        form.reset();
        if (msg)
            msg.textContent = 'Expense added!';
        setTimeout(() => { if (msg)
            msg.textContent = ''; }, 1500);
    });
}
// 10) Filter buttons wiring
function setupFilters() {
    const $ = (sel) => document.querySelector(sel);
    const applyBtn = $('#apply-filters');
    const clearBtn = $('#clear-filters');
    if (applyBtn)
        applyBtn.addEventListener('click', renderFilters);
    if (clearBtn)
        clearBtn.addEventListener('click', () => {
            const catSel = document.getElementById('filter-category');
            const yearInput = document.getElementById('filter-year');
            const monthInput = document.getElementById('filter-month');
            if (catSel)
                catSel.value = '';
            if (yearInput)
                yearInput.value = '';
            if (monthInput)
                monthInput.value = '';
            renderFilters();
        });
    // Initial filtered render 
    renderFilters();
}
if (typeof window !== 'undefined') {
    window.ExpenseModule = {
        Category, getTotal, getByCategory, getReimbursedStats, filterByMonth,
        isValidExpense, expenses
    };
    const start = () => {
        renderDemo(); // KPIs only
        setupAddForm(); // Add form
        setupFilters(); // Filter UI
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    }
    else {
        start();
    }
}
else {
    renderDemo();
}
//# sourceMappingURL=expenseTracker.js.map