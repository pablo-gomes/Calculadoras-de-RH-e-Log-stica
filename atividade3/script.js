
const tiers = [
    { min: 1, max: 49, valor: 4.50, label: '1 a 49', tier: 1 },
    { min: 50, max: 99, valor: 4.10, label: '50 a 99', tier: 2 },
    { min: 100, max: 149, valor: 3.80, label: '100 a 149', tier: 3 },
    { min: 150, max: Infinity, valor: 3.60, label: '150 ou +', tier: 4 },
];

function getTier(n) {
    return tiers.find(t => n >= t.min && n <= t.max);
}

function fmtBRL(v) {
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarFaixa() {
    const n = parseInt(document.getElementById('pessoas').value) || 0;
    const hint = document.getElementById('tier-hint');
    if (n <= 0) { hint.textContent = '—'; hint.classList.remove('active'); return; }
    const t = getTier(n);
    if (t) {
        hint.textContent = `Faixa: ${t.label} → ${fmtBRL(t.valor)}/pessoa/dia`;
        hint.classList.add('active');
    }
}

['pessoas', 'dias'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
        if (e.key === 'Enter') calcular();
    });
});

function calcular() {
    const errorEl = document.getElementById('error');
    const resultEl = document.getElementById('result');

    const pessoas = parseInt(document.getElementById('pessoas').value) || 0;
    const dias = parseInt(document.getElementById('dias').value) || 0;

    document.querySelectorAll('#tableBody tr').forEach(r => r.classList.remove('active-row'));

    if (pessoas <= 0 || dias <= 0) {
        errorEl.classList.add('show');
        resultEl.classList.remove('show');
        return;
    }

    errorEl.classList.remove('show');

    const t = getTier(pessoas);
    const custoDia = t.valor * pessoas;
    const custoMes = custoDia * dias;

    document.getElementById('r-pessoas').textContent = `${pessoas} funcionários`;
    document.getElementById('r-dias').textContent = `${dias} dias úteis`;
    document.getElementById('r-faixa').textContent = `${t.label} funcionários`;
    document.getElementById('r-valor-dia').textContent = fmtBRL(t.valor);
    document.getElementById('r-custo-dia').textContent = fmtBRL(custoDia);
    document.getElementById('r-formula-dia').textContent = `${pessoas} pessoas × ${fmtBRL(t.valor)} = ${fmtBRL(custoDia)}/dia`;
    document.getElementById('r-total').textContent = fmtBRL(custoMes);
    document.getElementById('r-formula-total').textContent = `${fmtBRL(custoDia)}/dia × ${dias} dias = ${fmtBRL(custoMes)}`;

    resultEl.classList.remove('show');
    void resultEl.offsetWidth;
    resultEl.classList.add('show');

    const activeRow = document.querySelector(`#tableBody tr[data-tier="${t.tier}"]`);
    if (activeRow) activeRow.classList.add('active-row');
}
