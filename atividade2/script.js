
const salaryInput = document.getElementById('salary');

salaryInput.addEventListener('input', () => {
    let raw = salaryInput.value.replace(/\D/g, '');
    if (!raw) { salaryInput.value = ''; return; }
    const num = parseFloat(raw) / 100;
    salaryInput.value = num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
});

['salary', 'horasUteis', 'horasFds'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
        if (e.key === 'Enter') calcular();
    });
});

function parseBRL(str) {
    return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
}

function fmtBRL(v) {
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function fmtH(v) {
    return v === 1 ? '1h' : `${v}h`;
}

function calcular() {
    const errorEl = document.getElementById('error');
    const resultEl = document.getElementById('result');

    const salary = parseBRL(salaryInput.value);
    const horasU = parseFloat(document.getElementById('horasUteis').value) || 0;
    const horasF = parseFloat(document.getElementById('horasFds').value) || 0;

    if (!salary || salary <= 0 || (horasU <= 0 && horasF <= 0)) {
        errorEl.classList.add('show');
        resultEl.classList.remove('show');
        return;
    }

    errorEl.classList.remove('show');

    const valorHora = salary / 200;
    const totalUteis = valorHora * horasU;
    const totalFds = valorHora * horasF * 1.5;
    const total = totalUteis + totalFds;

    document.getElementById('r-hora').textContent = fmtBRL(valorHora);
    document.getElementById('r-hora-formula').textContent = `${fmtBRL(salary)} ÷ 200h = ${fmtBRL(valorHora)}/h`;

    document.getElementById('r-uteis-h').textContent = fmtH(horasU);
    document.getElementById('r-uteis-val').textContent = fmtBRL(totalUteis);
    document.getElementById('r-uteis-formula').textContent = `${fmtH(horasU)} × ${fmtBRL(valorHora)} = ${fmtBRL(totalUteis)}`;

    document.getElementById('r-fds-h').textContent = fmtH(horasF);
    document.getElementById('r-fds-val').textContent = fmtBRL(totalFds);
    document.getElementById('r-fds-formula').textContent = `${fmtH(horasF)} × ${fmtBRL(valorHora)} × 1,5 = ${fmtBRL(totalFds)}`;

    document.getElementById('r-total').textContent = fmtBRL(total);
    document.getElementById('r-total-formula').textContent = `${fmtBRL(totalUteis)} + ${fmtBRL(totalFds)} = ${fmtBRL(total)}`;

    resultEl.classList.remove('show');
    void resultEl.offsetWidth;
    resultEl.classList.add('show');
}
