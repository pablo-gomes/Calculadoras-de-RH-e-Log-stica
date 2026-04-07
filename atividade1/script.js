
const salaryInput = document.getElementById('salary');

// Format as BRL while typing
salaryInput.addEventListener('input', () => {
    let raw = salaryInput.value.replace(/\D/g, '');
    if (!raw) { salaryInput.value = ''; return; }
    const num = parseFloat(raw) / 100;
    salaryInput.value = num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
});

salaryInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') calcular();
});

function parseBRL(str) {
    return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
}

function formatBRL(val) {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function getTier(salary) {
    if (salary <= 1200) return { pct: 16, tier: 1 };
    if (salary <= 2100) return { pct: 13, tier: 2 };
    if (salary <= 3000) return { pct: 10, tier: 3 };
    return { pct: 5, tier: 4 };
}

function calcular() {
    const errorEl = document.getElementById('error');
    const resultEl = document.getElementById('result');
    const salary = parseBRL(salaryInput.value);

    // reset highlights
    document.querySelectorAll('#tableBody tr').forEach(r => r.classList.remove('active-row'));

    if (!salary || salary <= 0) {
        errorEl.classList.add('show');
        resultEl.classList.remove('show');
        return;
    }

    errorEl.classList.remove('show');

    const { pct, tier } = getTier(salary);
    const increase = salary * pct / 100;
    const newSalary = salary + increase;

    document.getElementById('r-original').textContent = formatBRL(salary);
    document.getElementById('r-pct').textContent = `${pct}%`;
    document.getElementById('r-inc').textContent = formatBRL(increase);
    document.getElementById('r-new').textContent = formatBRL(newSalary);

    resultEl.classList.remove('show');
    // force reflow for re-animation
    void resultEl.offsetWidth;
    resultEl.classList.add('show');

    // highlight active tier
    const activeRow = document.querySelector(`#tableBody tr[data-tier="${tier}"]`);
    if (activeRow) activeRow.classList.add('active-row');
    activeRow?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
