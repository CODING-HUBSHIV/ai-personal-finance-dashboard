// --- Constants & State ---
const STORAGE_KEY = 'fintrack_transactions';
const API_KEY_STORAGE = 'groq_api_key';
let transactions = loadTransactions();
let editingId = null;


const categories = {
    expense: [
        { name: 'Food & Drinks', icon: 'restaurant', color: 'amber' },
        { name: 'Shopping', icon: 'shopping_bag', color: 'emerald' },
        { name: 'Housing', icon: 'home', color: 'pink' },
        { name: 'Transportation', icon: 'directions_car', color: 'purple' },
        { name: 'Entertainment', icon: 'movie', color: 'indigo' },
        { name: 'Utilities', icon: 'bolt', color: 'yellow' },
        { name: 'Health', icon: 'medical_services', color: 'red' },
        { name: 'Others', icon: 'category', color: 'slate' }
    ],
    income: [
        { name: 'Salary', icon: 'work', color: 'blue' },
        { name: 'Investments', icon: 'trending_up', color: 'green' },
        { name: 'Freelance', icon: 'laptop_mac', color: 'cyan' },
        { name: 'Gifts', icon: 'card_giftcard', color: 'pink' },
        { name: 'Others', icon: 'attach_money', color: 'slate' }
    ]
};

// --- DOM Elements ---
const views = {
    dashboard: document.getElementById('dashboard-view'),
    transactions: document.getElementById('transactions-view'),
    addTransaction: document.getElementById('add-transaction-view')
};

const navLinks = {
    dashboard: document.getElementById('nav-dashboard'),
    transactions: document.getElementById('nav-transactions')
};

const sidebar = document.getElementById('sidebar');

const buttons = {
    addTxDash: document.getElementById('btn-add-transaction-dash'),
    addTx: document.getElementById('btn-add-transaction'),
    backToDash: document.getElementById('btn-back-dashboard'),
    viewAll: document.getElementById('view-all-btn'),
    settings: document.getElementById('btn-settings'),
    closeSettings: document.getElementById('btn-close-settings'),
    saveSettings: document.getElementById('btn-save-settings'),
    resetSettings: document.getElementById('btn-reset-settings'),
    generateAI: document.getElementById('btn-generate-ai'),
    menuDash: document.getElementById('btn-menu'),
    menuTx: document.getElementById('btn-menu-transactions'),
    closeSidebar: document.getElementById('btn-close-sidebar')
};

const form = {
    element: document.getElementById('add-transaction-form'),
    amount: document.getElementById('amount'),
    category: document.getElementById('category'),
    date: document.getElementById('date'),
    note: document.getElementById('note'),
    typeInputs: document.getElementsByName('type'),
    title: document.getElementById('form-title'),
    subtitle: document.getElementById('form-subtitle'),
    submitText: document.getElementById('form-submit-text'),
    icon: document.getElementById('form-icon')
};

const settingsModal = document.getElementById('settings-modal');
const apiKeyInput = document.getElementById('api-key-input');
const spendingWarning = document.getElementById('spending-warning');
const aiInsightText = document.getElementById('ai-insight-text');


// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupForm();
    setupSettings();
    renderAll();
    resetForm();
    // Auto-generate AI report ON LOAD
    generateAIReport(true);
});

// --- Data Management ---

function loadTransactions() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveTransactions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    renderAll();
}

function addTransaction(transaction) {
    transactions.unshift(transaction); // Add to beginning
    saveTransactions();
}

function updateTransaction(updatedTx) {
    const index = transactions.findIndex(t => t.id === updatedTx.id);
    if (index !== -1) {
        transactions[index] = updatedTx;
        saveTransactions();
    }
}

function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveTransactions();
    }
}

function togglePin(id) {
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
        transactions[index].pinned = !transactions[index].pinned;
        saveTransactions();
    }
}

function getSortedTransactions() {
    // Sort logic: Pinned first, then by Date (descending)
    return [...transactions].sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.date) - new Date(a.date);
    });
}

function getTotals() {
    return transactions.reduce((acc, t) => {
        const amount = parseFloat(t.amount);
        if (t.type === 'income') {
            acc.income += amount;
            acc.balance += amount;
        } else {
            acc.expense += amount;
            acc.balance -= amount;
        }
        return acc;
    }, { income: 0, expense: 0, balance: 0 });
}

function getMonthlySavings() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyStats = transactions.reduce((acc, t) => {
        const date = new Date(t.date);
        if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
            const amount = parseFloat(t.amount);
            if (t.type === 'income') acc.income += amount;
            else acc.expense += amount;
        }
        return acc;
    }, { income: 0, expense: 0 });

    return monthlyStats.income - monthlyStats.expense;
}

// --- Rendering ---

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount).replace('₹', '');
}

function renderAll() {
    renderDashboard();
    renderTransactionsTable();
}

function renderDashboard() {
    const totals = getTotals();

    // Update Stats
    document.getElementById('total-balance').innerHTML = `<span class="text-2xl font-bold text-primary">₹</span>${formatCurrency(totals.balance)}`;
    document.getElementById('total-income').innerHTML = `<span class="text-xl font-bold text-emerald-500">₹</span>${formatCurrency(totals.income)}`;
    document.getElementById('total-expenses').innerHTML = `<span class="text-xl font-bold text-rose-500">₹</span>${formatCurrency(totals.expense)}`;

    // Monthly Savings
    const savings = getMonthlySavings();
    document.getElementById('monthly-savings').textContent = `₹${formatCurrency(savings)}`;

    // Quick Status logic & Overspending Check
    const statusEl = document.getElementById('financial-status');
    const spendingRatio = totals.income > 0 ? (totals.expense / totals.income) * 100 : 0;

    if (spendingRatio > 85) {
        spendingWarning.classList.remove('hidden');
    } else {
        spendingWarning.classList.add('hidden');
    }

    if (savings > 0) {
        statusEl.className = "flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-100 dark:border-emerald-800/50";
        statusEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span><span class="text-sm font-bold uppercase tracking-tight">On Track</span>`;
    } else {
        statusEl.className = "flex items-center gap-2 px-3 py-1.5 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-full border border-rose-100 dark:border-rose-800/50";
        statusEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span><span class="text-sm font-bold uppercase tracking-tight">Overspending</span>`;
    }

    // Default AI Insight Text
    // Default AI Insight Text
    if (!aiInsightText.dataset.generated && !aiInsightText.textContent.includes("Generating")) {
        if (totals.balance > 0 && savings > 0) {
            aiInsightText.textContent = "Your finances look healthy! Analyzing details...";
        } else if (totals.balance < 0) {
            aiInsightText.textContent = "Balance is negative. Analyzing spending patterns...";
        } else {
            aiInsightText.textContent = "Welcome! Analyzing your financial data...";
        }
    }

    // Recent Transactions List (Sorted)
    const recentList = document.getElementById('recent-transactions-list');
    const sortedTx = getSortedTransactions().slice(0, 5);

    if (sortedTx.length === 0) {
        recentList.innerHTML = '<div class="p-8 text-center text-slate-400 text-sm">No transactions yet.</div>';
    } else {
        recentList.innerHTML = sortedTx.map(t => {
            const isIncome = t.type === 'income';
            const colorClass = isIncome ? 'text-emerald-500' : 'text-rose-500';
            const sign = isIncome ? '+' : '-';
            const catInfo = getCategoryInfo(t.type, t.category);
            const pinClass = t.pinned ? 'text-primary' : 'text-slate-300 hover:text-slate-500';

            return `
            <div class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors group ${t.pinned ? 'bg-primary/5' : ''}">
                <div class="flex items-center gap-4 cursor-pointer" onclick="editTransaction(${t.id})">
                    <div class="w-10 h-10 rounded-lg bg-${catInfo.color}-100 dark:bg-${catInfo.color}-900/30 flex items-center justify-center text-${catInfo.color}-600 dark:text-${catInfo.color}-400">
                        <span class="material-icons">${catInfo.icon}</span>
                    </div>
                    <div>
                        <p class="font-bold text-slate-900 dark:text-white text-sm hover:text-primary transition-colors flex items-center gap-2">
                             ${t.note || t.category}
                             ${t.pinned ? '<span class="material-icons text-xs text-primary transform -rotate-45">push_pin</span>' : ''}
                        </p>
                        <p class="text-xs text-slate-500">${new Date(t.date).toLocaleDateString()} • ${t.category}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <p class="font-extrabold ${colorClass} text-sm whitespace-nowrap">${sign} ₹${formatCurrency(t.amount)}</p>
                    <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onclick="togglePin(${t.id})" class="${pinClass} transition-colors p-1" title="${t.pinned ? 'Unpin' : 'Pin'}">
                            <span class="material-icons text-lg">push_pin</span>
                        </button>
                         <button onclick="editTransaction(${t.id})" class="text-slate-400 hover:text-primary transition-colors p-1" title="Edit">
                            <span class="material-icons text-lg">edit</span>
                        </button>
                        <button onclick="deleteTransaction(${t.id})" class="text-slate-400 hover:text-rose-500 transition-colors p-1" title="Delete">
                            <span class="material-icons text-lg">delete</span>
                        </button>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    }
}

function renderTransactionsTable() {
    const tbody = document.querySelector('tbody');
    const sortedTx = getSortedTransactions();

    if (sortedTx.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="p-8 text-center text-slate-400 text-sm">No transactions found.</td></tr>';
        return;
    }

    tbody.innerHTML = sortedTx.map(t => {
        const isIncome = t.type === 'income';
        const colorClass = isIncome ? 'text-emerald-500' : 'text-rose-500';
        const sign = isIncome ? '+' : '-';
        const catInfo = getCategoryInfo(t.type, t.category);
        const pinClass = t.pinned ? 'text-primary' : 'text-slate-300 hover:text-slate-500';

        return `
        <tr class="hover:bg-slate-50 dark:hover:bg-zinc-800/30 transition-colors group ${t.pinned ? 'bg-primary/5' : ''}">
            <td class="px-6 py-4">
                <div class="flex items-center gap-3 cursor-pointer" onclick="editTransaction(${t.id})">
                    <div class="w-8 h-8 rounded-lg bg-${catInfo.color}-100 dark:bg-${catInfo.color}-900/30 flex items-center justify-center text-${catInfo.color}-600 dark:text-${catInfo.color}-400">
                        <span class="material-icons text-sm">${catInfo.icon}</span>
                    </div>
                    <span class="font-semibold text-slate-900 dark:text-white text-sm hover:text-primary transition-colors flex items-center gap-2">
                        ${t.category}
                        ${t.pinned ? '<span class="material-icons text-xs text-primary transform -rotate-45">push_pin</span>' : ''}
                    </span>
                </div>
            </td>
            <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">${new Date(t.date).toLocaleDateString()}</td>
            <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">${t.note || '-'}</td>
            <td class="px-6 py-4 text-sm font-extrabold ${colorClass} text-right">${sign} ₹${formatCurrency(t.amount)}</td>
            <td class="px-6 py-4 text-center">
                <div class="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="togglePin(${t.id})" class="${pinClass} transition-colors" title="${t.pinned ? 'Unpin' : 'Pin'}">
                        <span class="material-icons text-lg">push_pin</span>
                    </button>
                    <button onclick="editTransaction(${t.id})" class="text-slate-400 hover:text-primary transition-colors" title="Edit">
                        <span class="material-icons text-lg">edit</span>
                    </button>
                    <button onclick="deleteTransaction(${t.id})" class="text-slate-400 hover:text-rose-500 transition-colors" title="Delete">
                        <span class="material-icons text-lg">delete</span>
                    </button>
                </div>
            </td>
        </tr>
        `;
    }).join('');
}

function getCategoryInfo(type, categoryName) {
    const list = categories[type] || [];
    return list.find(c => c.name === categoryName) || { icon: 'help', color: 'slate' };
}




// --- Navigation & UI Interaction ---

function setupNavigation() {
    navLinks.dashboard.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('dashboard');
        if (window.innerWidth < 768) toggleSidebar();
    });

    navLinks.transactions.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('transactions');
        if (window.innerWidth < 768) toggleSidebar();
    });

    // Simplified setupNavigation (Settings logic moved to setupSettings)
    buttons.addTxDash.addEventListener('click', () => {
        resetForm();
        showAddTransaction();
    });
    buttons.addTx.addEventListener('click', () => {
        resetForm();
        showAddTransaction();
    });
    buttons.backToDash.addEventListener('click', hideAddTransaction);
    buttons.viewAll.addEventListener('click', () => switchView('transactions'));

    // Sidebar Toggle Logic
    const toggleSidebar = () => {
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
            // Mobile: just toggle the negative translation to show/hide
            sidebar.classList.toggle('-translate-x-full');
        } else {
            // Desktop: toggle the class that forces it to show (md:translate-x-0)
            // When removed, it falls back to -translate-x-full (hidden)
            sidebar.classList.toggle('md:translate-x-0');

            // Also toggle the margin on main content
            const mainContent = document.getElementById('main-content');
            if (mainContent) {
                mainContent.classList.toggle('md:ml-64');
            }
        }
    };

    if (buttons.menuDash) {
        buttons.menuDash.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });
    }

    if (buttons.menuTx) {
        buttons.menuTx.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });
    }

    if (buttons.closeSidebar) {
        buttons.closeSidebar.addEventListener('click', () => {
            toggleSidebar();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideAddTransaction();
            settingsModal.classList.add('hidden');
        }
    });

    // AI Button
    buttons.generateAI.addEventListener('click', generateAIReport);
}

function switchView(viewName) {
    if (viewName === 'dashboard') {
        navLinks.dashboard.classList.add('bg-primary', 'text-white', 'shadow-lg');
        navLinks.dashboard.classList.remove('text-slate-500', 'hover:bg-primary/10');

        navLinks.transactions.classList.remove('bg-primary', 'text-white', 'shadow-lg');
        navLinks.transactions.classList.add('text-slate-500', 'hover:bg-primary/10');

        views.dashboard.classList.remove('hidden');
        views.transactions.classList.add('hidden');
        // Mobile Sidebar auto-close logic could go here if navigation happened from sidebar
    } else {
        navLinks.transactions.classList.add('bg-primary', 'text-white', 'shadow-lg');
        navLinks.transactions.classList.remove('text-slate-500', 'hover:bg-primary/10');

        navLinks.dashboard.classList.remove('bg-primary', 'text-white', 'shadow-lg');
        navLinks.dashboard.classList.add('text-slate-500', 'hover:bg-primary/10');

        views.dashboard.classList.add('hidden');
        views.transactions.classList.remove('hidden');
    }
    views.addTransaction.classList.add('hidden');
}

function showAddTransaction() {
    views.addTransaction.classList.remove('hidden');
    if (editingId) {
        form.amount.focus();
    } else {
        form.amount.focus();
    }
}

function hideAddTransaction() {
    views.addTransaction.classList.add('hidden');
    resetForm();
}

function editTransaction(id) {
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;

    editingId = id;

    // UI Updates for Edit Mode
    if (form.title) form.title.textContent = "Edit Transaction";
    if (form.subtitle) form.subtitle.textContent = "Update details for this transaction";
    if (form.submitText) form.submitText.textContent = "Update Transaction";
    if (form.icon) form.icon.textContent = "edit";

    // Populate Form
    form.amount.value = tx.amount;
    form.date.value = tx.date;
    form.note.value = tx.note || '';

    // Set Radio Type
    const radio = document.querySelector(`input[name="type"][value="${tx.type}"]`);
    if (radio) {
        radio.checked = true;
        updateCategoryOptions(tx.type);
    }

    // Set Category (after options populated)
    const buttons = document.getElementById('category-grid').getElementsByTagName('button');
    for (let btn of buttons) {
        if (btn.textContent.trim().includes(tx.category)) {
            selectCategory(tx.category, btn);
            break;
        }
    }

    views.addTransaction.classList.remove('hidden');
}

// --- Settings & AI ---

function setupSettings() {
    // Settings Modal
    buttons.settings.addEventListener('click', () => {
        const storedKey = localStorage.getItem(API_KEY_STORAGE);
        apiKeyInput.value = storedKey ? '********' : '';
        settingsModal.classList.remove('hidden');
    });

    buttons.closeSettings.addEventListener('click', () => {
        settingsModal.classList.add('hidden');
    });

    buttons.saveSettings.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        if (key && key !== '********') {
            localStorage.setItem(API_KEY_STORAGE, key);
            alert('Custom API Key saved! Using your personal key.');
            settingsModal.classList.add('hidden');
            // Regenerate report immediately
            generateAIReport();
        } else if (key === '********') {
            settingsModal.classList.add('hidden');
        } else {
            alert('Please enter a valid API Key.');
        }
    });

    buttons.resetSettings.addEventListener('click', () => {
        localStorage.removeItem(API_KEY_STORAGE);
        apiKeyInput.value = '';
        alert('Custom key removed. Reverting to default server key.');
        settingsModal.classList.add('hidden');
        // Regenerate report immediately using server key
        generateAIReport();
    });
}

async function generateAIReport(isAuto = false) {
    const userKey = localStorage.getItem(API_KEY_STORAGE);

    aiInsightText.textContent = "Generating concise financial summary...";
    aiInsightText.classList.add("animate-pulse");

    // Prepare data summary
    const totals = getTotals();
    const recentTx = transactions.slice(0, 10).map(t => `${t.date}: ${t.type} - ${t.category} (${t.amount})`).join('\n');

    const prompt = `
        As a financial advisor, analyze this spending data:
        Total Income: ${totals.income}
        Total Expenses: ${totals.expense}
        Balance: ${totals.balance}
        Recent Transactions:
        ${recentTx}

        Give a very brief, encouraging, and actionable summary (max 2-3 sentences) on their current financial status and one specific tip. Address the user directly. Keep it short.
    `;

    try {
        let advice = "Unable to generate advice.";

        if (userKey) {
            // Priority 1: Use User's Key (Local)
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${userKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    messages: [{ role: 'user', content: prompt }],
                    model: 'llama-3.1-8b-instant'
                })
            });
            if (!response.ok) throw new Error('Client API Request Failed');
            const data = await response.json();
            advice = data.choices[0]?.message?.content;

        } else {
            // Priority 2: Use Vercel Serverless Function (Hidden Key)
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });

            if (!response.ok) {
                // Check if it's a 404 (likely running locally without server or GitHub pages)
                if (response.status === 404) {
                    throw new Error('Server API not found. Please add your own Key.');
                }
                const errData = await response.json();
                throw new Error(errData.error || 'Server Request Failed');
            }
            const data = await response.json();
            advice = data.choices[0]?.message?.content;
        }

        aiInsightText.textContent = advice || "Could not generate advice.";
        aiInsightText.classList.remove("animate-pulse");
        aiInsightText.dataset.generated = "true";

    } catch (error) {
        console.error(error);
        aiInsightText.textContent = "Unable to generate insights. Check API Key in Settings.";
        aiInsightText.classList.remove("animate-pulse");

        // Only alert if manual click, otherwise just change text
        if (!isAuto) {
            buttons.settings.click();
        } else {
            // If auto-fail, show a gentle prompt in the text box
            aiInsightText.textContent = "Welcome! Add your API Key in Settings to get AI insights, or deploy to Vercel.";
        }
    }
}


// --- Form Handling ---

function setupForm() {
    Array.from(form.typeInputs).forEach(input => {
        input.addEventListener('change', (e) => updateCategoryOptions(e.target.value));
    });

    document.getElementById('btn-date-today').addEventListener('click', () => {
        const today = new Date();
        today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
        form.date.value = today.toISOString().slice(0, 10);
    });

    document.getElementById('btn-date-yesterday').addEventListener('click', () => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        yesterday.setMinutes(yesterday.getMinutes() - yesterday.getTimezoneOffset());
        form.date.value = yesterday.toISOString().slice(0, 10);
    });

    form.element.addEventListener('submit', (e) => {
        e.preventDefault();

        const type = document.querySelector('input[name="type"]:checked').value;
        const amount = parseFloat(form.amount.value);
        const category = form.category.value;
        const date = form.date.value;
        const note = form.note.value;

        if (!amount || !category || !date) {
            if (!category) document.getElementById('category-error').classList.remove('hidden');
            return;
        }

        if (editingId) {
            const index = transactions.findIndex(t => t.id === editingId);
            const updatedTx = {
                id: editingId,
                type,
                amount,
                category,
                date,
                note,
                pinned: transactions[index].pinned || false // preserve pinned state
            };
            updateTransaction(updatedTx);
        } else {
            const newTx = {
                id: Date.now(),
                type,
                amount,
                category,
                date,
                note,
                pinned: false
            };
            addTransaction(newTx);
        }

        hideAddTransaction();
    });
}

function resetForm() {
    editingId = null;
    form.element.reset();

    // Reset Texts
    if (form.title) form.title.textContent = "Add Transaction";
    if (form.subtitle) form.subtitle.textContent = "Record a new income or expense entry";
    if (form.submitText) form.submitText.textContent = "Save Transaction";
    if (form.icon) form.icon.textContent = "add_card";

    // Reset date to today
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    form.date.value = today.toISOString().slice(0, 10);

    document.getElementById('category-error').classList.add('hidden');

    // Default to expense
    const expenseRadio = document.querySelector('input[name="type"][value="expense"]');
    if (expenseRadio) expenseRadio.checked = true;
    updateCategoryOptions('expense');
}

function updateCategoryOptions(type) {
    const grid = document.getElementById('category-grid');
    const hiddenInput = document.getElementById('category');

    grid.innerHTML = '';
    hiddenInput.value = '';
    document.getElementById('category-error').classList.add('hidden');
    const options = categories[type];
    if (!options) return;

    options.forEach(c => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-800/50 hover:bg-white dark:hover:bg-zinc-800 hover:shadow-sm transition-all group`;
        btn.onclick = () => selectCategory(c.name, btn);

        btn.innerHTML = `
            <div class="w-10 h-10 rounded-full bg-${c.color}-100 dark:bg-${c.color}-900/30 flex items-center justify-center text-${c.color}-600 dark:text-${c.color}-400 mb-2 group-hover:scale-110 transition-transform">
                <span class="material-icons text-xl">${c.icon}</span>
            </div>
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300 pointer-events-none">${c.name}</span>
        `;
        grid.appendChild(btn);
    });
}

function selectCategory(name, btnElement) {
    document.getElementById('category').value = name;
    document.getElementById('category-error').classList.add('hidden');

    const allBtns = document.getElementById('category-grid').children;
    Array.from(allBtns).forEach(b => {
        b.classList.remove('ring-2', 'ring-primary', 'bg-white', 'dark:bg-zinc-800', 'shadow-md');
        b.classList.add('border-slate-100', 'dark:border-zinc-800', 'bg-slate-50', 'dark:bg-zinc-800/50');
    });

    btnElement.classList.remove('border-slate-100', 'dark:border-zinc-800', 'bg-slate-50', 'dark:bg-zinc-800/50');
    btnElement.classList.add('ring-2', 'ring-primary', 'bg-white', 'dark:bg-zinc-800', 'shadow-md');
}
