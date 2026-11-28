const r = require("raylib");

const createTonebar = function (x, y, width, height, color, note, key) {
  return {
    rec: { x, y, width, height },
    color,
    note,
    sound: r.LoadSound(`notes/Xyl-${note}.wav`),
    key,
    original: { x, y },
    offset: { x: 0, y: 0 },
    animationOffset: { x: 0, y: -64 },
    maximumY: y - 6,
    isAnimating: false,
  };
};

const drawSupportPins = function (rec) {
  const centerX = rec.x + rec.width / 2;
  const pins = {
    top: {
      x: centerX,
      y: rec.y + rec.height * 0.12,
    },
    bottom: {
      x: centerX,
      y: rec.y + rec.height * 0.88,
    },
    radius: 10,
  };

  r.DrawCircleV(pins.top, pins.radius, r.WHITE);
  r.DrawCircleV(pins.bottom, pins.radius, r.WHITE);
};

const drawNote = function (rec, note) {
  const fontOffset = 14;
  const notePosition = {
    x: rec.x + 25,
    y: rec.y + rec.height / 2 - fontOffset,
  };

  r.DrawText(note, notePosition.x, notePosition.y, 25, r.WHITE);
};

const drawTonebar = function (config) {
  const { rec, color, note } = config;

  r.DrawRectangleRounded(rec, 0.4, 720, color);
  drawSupportPins(rec);
  drawNote(rec, note);
};

const drawXylophone = function (xylophone) {
  for (const tonebar of xylophone) {
    drawTonebar(tonebar);
  }
};

function reset(tonebar) {
  const { rec, original, offset } = tonebar;

  rec.y = original.y;
  offset.x = 0;
  offset.y = 0;
  tonebar.isAnimating = false;
}

const animateXylophone = function (xylophone, dt) {
  for (const tonebar of xylophone) {
    const { rec, offset, maximumY } = tonebar;

    rec.x += offset.x * dt;
    rec.y += offset.y * dt;

    if (rec.y <= maximumY) {
      reset(tonebar);
    }
  }
};

const playTonebar = function (tonebar) {
  const { key, offset, animationOffset, sound } = tonebar;

  if (r.IsKeyPressed(key)) {
    offset.x = animationOffset.x;
    offset.y = animationOffset.y;
    tonebar.isAnimating = true;

    r.PlaySound(sound);
  }
};

const playXylophone = function (xylophone) {
  for (const tonebar of xylophone) {
    playTonebar(tonebar);
  }
};

module.exports = {
  createTonebar,
  drawXylophone,
  playXylophone,
  animateXylophone,
};
