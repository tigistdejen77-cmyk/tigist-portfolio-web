// Toggle quick calculator demo inside the Tigist Calculator card
const toggleDemoBtn = document.getElementById('toggleDemoBtn');
const quickDemoBox = document.getElementById('quickDemoBox');
const runCalcBtn = document.getElementById('runCalcBtn');
const demoResult = document.getElementById('demoResult');

toggleDemoBtn.addEventListener('click', () => {
  quickDemoBox.classList.toggle('hidden');
});

runCalcBtn.addEventListener('click', () => {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('operator').value;

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    demoResult.textContent = 'Result: Enter both numbers';
    return;
  }

  if (op === '/' && num2 === 0) {
    demoResult.textContent = 'Result: Cannot divide by zero';
    return;
  }

  let res = 0;
  if (op === '+') res = num1 + num2;
  if (op === '-') res = num1 - num2;
  if (op === '*') res = num1 * num2;
  if (op === '/') res = num1 / num2;

  const formatted = Number.isInteger(res) ? res : parseFloat(res.toFixed(6));
  demoResult.textContent = `Result: ${formatted}`;
});

// Lightbox modal when clicking the compact appreview.png thumbnail
const calcPreviewImg = document.getElementById('calcPreviewImg');
const imageModal = document.getElementById('imageModal');
const closeModalBtn = document.getElementById('closeModalBtn');

calcPreviewImg.parentElement.addEventListener('click', () => {
  imageModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  imageModal.classList.add('hidden');
});

imageModal.addEventListener('click', (e) => {
  if (e.target === imageModal) {
    imageModal.classList.add('hidden');
  }
});

// Copy email address button
const copyEmailBtn = document.getElementById('copyEmailBtn');
copyEmailBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('tigistdejen77@gmail.com').then(() => {
    const oldText = copyEmailBtn.textContent;
    copyEmailBtn.textContent = 'Email Copied!';
    setTimeout(() => {
      copyEmailBtn.textContent = oldText;
    }, 1800);
  });
});