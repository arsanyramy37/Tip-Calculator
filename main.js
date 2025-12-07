const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');
const customTip = document.getElementById('customTip');
const tipAmount = document.getElementById('tipAmount');
const totalAmount = document.getElementById('total');
const resetBtn = document.getElementById('reset');
const error = document.getElementById('error');

let bill = 0;
let people = 1;
let tip = 0;

function calculate() {
  if (people <= 0) {
    error.style.display = 'block';
    return;
  } else {
    error.style.display = 'none';
  }
  let tipPerPerson = (bill * (tip / 100)) / people;
  let totalPerPerson = bill / people + tipPerPerson;
  tipAmount.textContent = `$${tipPerPerson.toFixed(2)}`;
  totalAmount.textContent = `$${totalPerPerson.toFixed(2)}`;
  resetBtn.disabled = false;
}

billInput.addEventListener('input', () => {
  bill = parseFloat(billInput.value) || 0;
  calculate();
});

peopleInput.addEventListener('input', () => {
  people = parseInt(peopleInput.value) || 0;
  calculate();
});

tipButtons.forEach((btn) =>
  btn.addEventListener('click', () => {
    tipButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    tip = parseFloat(btn.textContent.replace('%', ''));
    customTip.value = '';
    calculate();
  })
);

customTip.addEventListener('input', () => {
  tipButtons.forEach((b) => b.classList.remove('active'));
  tip = parseFloat(customTip.value) || 0;
  calculate();
});

resetBtn.addEventListener('click', () => {
  billInput.value = '';
  peopleInput.value = '';
  customTip.value = '';
  tipButtons.forEach((b) => b.classList.remove('active'));
  tipAmount.textContent = '$0.00';
  totalAmount.textContent = '$0.00';

  bill = 0;
  people = 1;
  tip = 0;

  resetBtn.disabled = true;
});
