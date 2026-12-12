// Learn Korean pages: a button with data-say reads its Korean text aloud with the browser's own
// Korean voice. No sound files are served. Without speech synthesis the buttons are switched off.
(function () {
  var synth = window.speechSynthesis;
  var buttons = document.querySelectorAll('[data-say]');
  if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
    buttons.forEach(function (button) { button.disabled = true; });
    return;
  }
  var voice = null;
  var pick = function () {
    voice = synth.getVoices().filter(function (v) { return /^ko/i.test(v.lang); })[0] || null;
  };
  pick();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', pick);
  var playing = null;
  var settle = function () {
    if (playing) playing.classList.remove('is-speaking');
    playing = null;
  };
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-say]');
    if (!button) return;
    synth.cancel();
    settle();
    var line = new SpeechSynthesisUtterance(button.getAttribute('data-say'));
    line.lang = 'ko-KR';
    if (voice) line.voice = voice;
    line.rate = 0.85;
    line.onend = settle;
    line.onerror = settle;
    playing = button;
    button.classList.add('is-speaking');
    synth.speak(line);
  });
})();
