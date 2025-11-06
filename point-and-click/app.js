$(function () {
  const sfxWasted = document.getElementById('sfx_wasted');
  const sfxPick = document.getElementById('sfx_pick');
  const sfxWin = document.getElementById('sfx_win');

  let hasItem = false;
  let dead = false;
  let win = false;

  $('#enemy').on('click', function () {
    if (dead || win) return;
    triggerWasted();
  });


  $('#item').on('click', function () {
    if (dead || win) return;
    hasItem = true;
    $('#hud').text('Objet ramassé ! Va vers la sortie.');
    try { sfxPick.currentTime = 0; sfxPick.play(); } catch (e) {}
    $(this).fadeOut(200);
  });

  $('#exit').on('click', function () {
    if (dead || win) return;
    if (hasItem) {
      triggerWin();
    } else {
      triggerWasted();
    }
  });


  $('#reset').on('click', reset);

  function triggerWasted() {
    dead = true;
    $('#scene').addClass('is-wasted');
    $('#wastedOverlay').removeClass('hidden');
    $('#hud').text('WASTED — Clique sur Reset pour rejouer.');
    try { sfxWasted.currentTime = 0; sfxWasted.play(); } catch (e) {}
  }

  function triggerWin() {
    win = true;
    $('#winOverlay').removeClass('hidden');
    $('#hud').text('Mission réussie ! Clique sur Reset pour rejouer.');
    try { sfxWin.currentTime = 0; sfxWin.play(); } catch (e) {}
  }

  function reset() {
    hasItem = false; dead = false; win = false;
    $('#scene').removeClass('is-wasted');
    $('#wastedOverlay, #winOverlay').addClass('hidden');
    $('#item').show();
    $('#hud').text('Ramasse l’objet puis rejoins la sortie. Évite l’ennemi !');
  }
});