const passwordInput = document.getElementById('passwordInput');
const toggleVisibilityBtn = document.getElementById('toggleVisibilityBtn');
const strengthLabel = document.getElementById('strengthLabel');
const entropyLabel = document.getElementById('entropyLabel');

const reqLength = document.getElementById('reqLength');
const reqUpper = document.getElementById('reqUpper');
const reqLower = document.getElementById('reqLower');
const reqNumber = document.getElementById('reqNumber');
const reqSymbol = document.getElementById('reqSymbol');

const bars = [
    document.getElementById('bar1'),
    document.getElementById('bar2'),
    document.getElementById('bar3'),
    document.getElementById('bar4')
];

const generatedPassword = document.getElementById('generatedPassword');
const copyBtn = document.getElementById('copyBtn');
const genLength = document.getElementById('genLength');
const lengthValue = document.getElementById('lengthValue');
const genUpper = document.getElementById('genUpper');
const genNumbers = document.getElementById('genNumbers');
const genSymbols = document.getElementById('genSymbols');
const generateBtn = document.getElementById('generateBtn');

document.addEventListener('DOMContentLoaded', () => {
    passwordInput.addEventListener('input', checkPasswordStrength);
    toggleVisibilityBtn.addEventListener('click', togglePasswordVisibility);
    genLength.addEventListener('input', (e) => { lengthValue.innerText = e.target.value; });
    generateBtn.addEventListener('click', generatePass);
    copyBtn.addEventListener('click', copyPass);
});

function togglePasswordVisibility() {
    const isPass = passwordInput.type === 'password';
    passwordInput.type = isPass ? 'text' : 'password';
    toggleVisibilityBtn.innerHTML = `<i class="fa-solid ${isPass ? 'fa-eye-slash' : 'fa-eye'} text-white"></i>`;
}

function checkPasswordStrength() {
    const p = passwordInput.value;
    const hasLength = p.length >= 8;
    const hasUp = /[A-Z]/.test(p);
    const hasLow = /[a-z]/.test(p);
    const hasNum = /[0-9]/.test(p);
    const hasSym = /[^A-Za-z0-9]/.test(p);

    updateRuleState(reqLength, hasLength);
    updateRuleState(reqUpper, hasUp);
    updateRuleState(reqLower, hasLow);
    updateRuleState(reqNumber, hasNum);
    updateRuleState(reqSymbol, hasSym);

    let poolSize = 0;
    if (hasUp) poolSize += 26;
    if (hasLow) poolSize += 26;
    if (hasNum) poolSize += 10;
    if (hasSym) poolSize += 32;

    const entropy = p.length > 0 && poolSize > 0 ? Math.round(p.length * Math.log2(poolSize)) : 0;
    entropyLabel.innerText = `${entropy} bits`;

    let score = 0;
    if (entropy > 0) score = 1;
    if (entropy > 35 && hasLength) score = 2;
    if (entropy > 55 && hasLength && (hasUp || hasLow) && hasNum) score = 3;
    if (entropy > 75 && hasLength && hasUp && hasLow && hasNum && hasSym) score = 4;

    bars.forEach((bar, idx) => {
        bar.className = 'strength-bar flex-grow-1';
        if (idx < score) {
            if (score === 1) bar.classList.add('bg-danger');
            else if (score === 2) bar.classList.add('bg-warning');
            else if (score === 3) bar.classList.add('bg-info');
            else if (score === 4) bar.classList.add('bg-success');
        }
    });

    if (score === 0) { strengthLabel.innerText = 'Empty'; strengthLabel.className = 'text-muted'; }
    else if (score === 1) { strengthLabel.innerText = 'Too Weak'; strengthLabel.className = 'text-danger'; }
    else if (score === 2) { strengthLabel.innerText = 'Weak'; strengthLabel.className = 'text-warning'; }
    else if (score === 3) { strengthLabel.innerText = 'Strong'; strengthLabel.className = 'text-info'; }
    else if (score === 4) { strengthLabel.innerText = 'Very Strong'; strengthLabel.className = 'text-success'; }
}

function updateRuleState(el, isMet) {
    const text = el.innerText.substring(1).trim();
    if (isMet) {
        el.className = 'mb-1 text-success';
        el.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>${text}`;
    } else {
        el.className = 'mb-1 text-muted';
        el.innerHTML = `<i class="fa-solid fa-circle-xmark me-2 text-danger"></i>${text}`;
    }
}

function generatePass() {
    const len = parseInt(genLength.value);
    const useUpper = genUpper.checked;
    const useNum = genNumbers.checked;
    const useSym = genSymbols.checked;

    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useNum) chars += '0123456789';
    if (useSym) chars += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let pass = '';
    for (let i = 0; i < len; i++) {
        pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    generatedPassword.value = pass;
}

function copyPass() {
    if (!generatedPassword.value) return;
    navigator.clipboard.writeText(generatedPassword.value);
    alert('Password copied to clipboard!');
}