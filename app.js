const fileInput = document.querySelector('#file');
const video = document.querySelector('#video');
const empty = document.querySelector('#empty');
const screenStatus = document.querySelector('#screenStatus');
const timeLabel = document.querySelector('#time');
const transport = ['play','pause','stop'].map(id => document.getElementById(id));
let objectUrl = null;

fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  video.src = objectUrl;
  video.style.display = 'block';
  video.load();
  empty.style.display = 'none';
  document.querySelector('.osd').style.display = 'block';
  screenStatus.textContent = file.name.toUpperCase().slice(0, 28);
  transport.forEach(button => button.disabled = false);
});
document.querySelector('#play').addEventListener('click', () => video.play());
document.querySelector('#pause').addEventListener('click', () => video.pause());
document.querySelector('#stop').addEventListener('click', () => { video.pause(); video.currentTime = 0; });
video.addEventListener('timeupdate', () => {
  const s = Math.floor(video.currentTime || 0);
  timeLabel.textContent = `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
});
document.querySelectorAll('[data-param]').forEach(input => {
  const output = input.parentElement.querySelector('output');
  const update = () => output.value = Number(input.value).toFixed(input.step.includes('.') ? Math.min(3, input.step.split('.')[1].length) : 0);
  input.addEventListener('input', update);
});
document.querySelector('#preset').addEventListener('change', e => {
  // Preset selection is retained for the future engine bridge. No fake visual filter is applied.
  document.querySelector('.panel-title span').textContent = '01 / ' + e.target.value.toUpperCase();
});
