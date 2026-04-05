const tooltip = document.getElementById('tooltip');
const markers = document.querySelectorAll('.marker');

markers.forEach((marker) => {
  marker.addEventListener('mouseenter', () => {
    tooltip.textContent = marker.dataset.note;
    tooltip.hidden = false;
  });

  marker.addEventListener('mousemove', (event) => {
    tooltip.style.left = `${event.clientX + 14}px`;
    tooltip.style.top = `${event.clientY + 14}px`;
  });

  marker.addEventListener('mouseleave', () => {
    tooltip.hidden = true;
  });

  marker.addEventListener('click', () => {
    tooltip.textContent = marker.dataset.note;
    tooltip.hidden = false;
  });
});

const flow = 78;
const sentiment = 64;
document.getElementById('flowScore').textContent = flow;
document.getElementById('sentimentScore').textContent = sentiment;
document.getElementById('signalBias').textContent = flow + sentiment > 130 ? 'Bullish' : 'Watchful';

document.getElementById('flowText').textContent =
  'Large wallets are clustering into a narrow range, suggesting stronger hands are active.';
document.getElementById('sentimentText').textContent =
  'Narrative tone is turning constructive after a short consolidation in social chatter.';
document.getElementById('setupText').textContent =
  'Best fits appear where accumulation, sentiment lift, and liquidity compression overlap.';
