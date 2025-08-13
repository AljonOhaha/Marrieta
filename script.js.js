const hearts = document.getElementById('hearts');

for (let i = 0; i < 20; i++) {
  const h = document.createElement('span');
  h.className = 'heart';
  const x = Math.random() * 100 + '%';
  h.style.setProperty('--x', x);
  h.style.setProperty('--dur', (8 + Math.random() * 8) + 's');
  h.style.setProperty('--delay', (Math.random() * 8) + 's');
  hearts.appendChild(h);
}