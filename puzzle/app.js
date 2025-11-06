$(function () {
  function shuffleTiles() {
    const $container = $('#pieces');
    const nodes = $container.children('.tile').toArray();
    nodes.sort(() => Math.random() - 0.5);
    $container.empty().append(nodes);
  }

  function enableDrag() {
    $('.tile').draggable({
      containment: 'window',
      scroll: false,
      stack: '.tile',
      start: function () { $(this).addClass('dragging'); },
      stop: function () { $(this).removeClass('dragging'); }
    });
  }

  $('#shuffle').on('click', shuffleTiles);

  shuffleTiles();
  enableDrag();
});