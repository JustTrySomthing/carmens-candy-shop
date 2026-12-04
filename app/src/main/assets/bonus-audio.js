'use strict';

function bindBonusMute(button, onChange) {
  const host = window.parent.CarmenBonusAudio;
  let settings = host?.getSettings() ?? { muted: false, soundEffects: true };

  function render() {
    button.setAttribute('aria-pressed', String(settings.muted));
    button.setAttribute('aria-label', settings.muted ? 'Unmute game audio' : 'Mute game audio');
    onChange?.(settings);
  }

  button.addEventListener('click', () => {
    settings = host?.toggleMute() ?? { ...settings, muted: !settings.muted };
    render();
  });
  render();
}
