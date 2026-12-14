var CODES = {
  37: 'left',
  38: 'up',
  39: 'right',
  40: 'down'
};

var pressed = {
  left: false,
  up: false,
  right: false,
  down: false
};

function keysPressed () {
  return (pressed.left || pressed.right || pressed.up || pressed.down);
}

function showPose (direction) {
  ['initial', 'left', 'right', 'up', 'down'].forEach(function(el) {
    document.getElementById(el).style.visibility = 'hidden';
  });

  if (direction) {
    document.getElementById(direction).style.visibility = 'visible';
  } else {
    document.getElementById('initial').style.visibility = 'visible';
  }
}

function tell (evt) {
  var direction = CODES[evt.which];

  if (!direction) {
    return;
  }

  if (evt.type === 'keydown') {
    pressed[direction] = true;
    showPose(direction);
  } else {
    pressed[direction] = false;

    if (!keysPressed()) {
      showPose(false);
    }
  }
}

window.onkeydown = window.onkeyup = tell;

var touchPointers = {};

function touchHeld (direction) {
  return Object.keys(touchPointers).some(function(id) {
    return touchPointers[id] === direction;
  });
}

function touchDown (evt) {
  var direction = evt.currentTarget.getAttribute('data-dir');

  evt.preventDefault();
  evt.currentTarget.setPointerCapture(evt.pointerId);
  touchPointers[evt.pointerId] = direction;
  pressed[direction] = true;
  showPose(direction);
}

function touchUp (evt) {
  var direction = touchPointers[evt.pointerId];

  if (!direction) {
    return;
  }

  delete touchPointers[evt.pointerId];

  if (!touchHeld(direction)) {
    pressed[direction] = false;
  }

  if (!keysPressed()) {
    showPose(false);
  }
}

Array.prototype.forEach.call(document.querySelectorAll('.touchZone'), function(zone) {
  zone.addEventListener('pointerdown', touchDown);
  zone.addEventListener('pointerup', touchUp);
  zone.addEventListener('pointercancel', touchUp);
  zone.addEventListener('contextmenu', function(evt) { evt.preventDefault(); });
});
