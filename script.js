const pumpkin = document.getElementById('pumpkin');
const hiddenArea = document.getElementById('hiddenArea');
const closeBtn = document.getElementById('closeBtn');

pumpkin.addEventListener('click', () => {
  pumpkin.classList.add('open');
  setTimeout(() => hiddenArea.classList.add('show'), 700);
});

closeBtn.addEventListener('click', () => {
  hiddenArea.classList.remove('show');
  setTimeout(() => pumpkin.classList.remove('open'), 500);
});