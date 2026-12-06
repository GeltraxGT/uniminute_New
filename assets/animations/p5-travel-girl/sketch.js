// Uniminute — Travel Girl, drawn with p5.brush (standalone build).
//
// The girl from the Blinkit "TRAVEL SALE" banner: straw hat, pink
// dress, ponytail, walking with a bob, pulling a yellow suitcase on
// spinning wheels, over a green hill, sun + drifting clouds.
//
// Rendering: one deterministic frame per page load, so frames can be
// screenshotted into a GIF / video:
//   index.html?frame=0&total=48   → phase 0.00 of a 2 s loop
//   index.html?frame=24&total=48  → phase 0.50
// brush.seed(42) is set every frame so the watercolour fills do not
// shimmer between frames. After drawing, brush.render() flushes to
// the canvas and #done is added for the screenshot harness.
//
// API used (standalone build, see p5.brush docs/standalone.md):
//   brush.createCanvas / scaleBrushes / angleMode / seed / clear
//   brush.push / pop / translate, brush.set / fill / noStroke /
//   noFill, brush.line / circle / rect / polygon / spline, render.
(function () {
  var params = new URLSearchParams(location.search);
  var frame = parseInt(params.get('frame') || '0', 10);
  var total = parseInt(params.get('total') || '48', 10);
  var phase = total > 0 ? (frame % total) / total : 0;

  var W = 480, H = 360;
  brush.createCanvas(W, H, { parent: '#stage' });
  brush.scaleBrushes(2.5);
  brush.angleMode(brush.DEGREES);
  brush.seed(42);

  var t = phase * 2 * Math.PI;
  var swing = Math.sin(t);            // -1..1 walk swing
  var bob = Math.sin(t) * 3;          // body bob (px)
  var groundY = 308;
  var cx = 175;                       // girl centre x

  brush.clear('#BFE0F2');
  brush.push();
  brush.translate(-W / 2, -H / 2);

  // ---- Sun (watercolour fill + pencil rays) ----
  brush.fill('#FFD76A', 210); brush.noStroke();
  brush.circle(420, 52, 24);
  brush.set('HB', '#E8A800', 1);
  for (var i = 0; i < 8; i++) {
    var a = i * 45 + phase * 18;
    var r1 = 32, r2 = 42;
    var rad = a * Math.PI / 180;
    brush.line(
      420 + Math.cos(rad) * r1, 52 + Math.sin(rad) * r1,
      420 + Math.cos(rad) * r2, 52 + Math.sin(rad) * r2
    );
  }

  // ---- Clouds (drifting with the walk phase) ----
  function cloud(x, y) {
    brush.fill('#FFFFFF', 230); brush.noStroke();
    brush.circle(x, y, 14);
    brush.circle(x + 18, y + 4, 10);
    brush.circle(x - 18, y + 4, 9);
  }
  cloud((60 + phase * 40) % 440 + 20, 40);
  cloud((300 + phase * 28) % 440 + 20, 22);

  // ---- Green hill ----
  brush.fill('#7BC96F', 210); brush.noStroke();
  brush.polygon([
    [0, 332], [120, 296], [300, 306], [480, 272], [480, 360], [0, 360]
  ]);
  // Little flowers on the hill.
  brush.fill('#FF8FB3', 230); brush.noStroke();
  brush.circle(52, 322, 4); brush.circle(428, 300, 4);
  brush.fill('#FFC531', 230); brush.noStroke();
  brush.circle(52, 322, 2); brush.circle(428, 300, 2);

  // ---- Suitcase (behind the pulling arm) ----
  // Knee-height, like the Blinkit banner — the first render had it
  // taller than half the girl.
  var caseX = 258, caseW = 42, caseH = 60;
  var caseY = groundY - 62 - Math.abs(swing) * 3;
  var hand = [cx + 52, groundY - 108 + bob];
  brush.set('marker', '#5B4636', 1.4);
  brush.line(hand[0], hand[1], caseX + 16, caseY + 2);
  brush.fill('#FFC531', 235); brush.noStroke();
  brush.rect(caseX, caseY, caseW, caseH, 'corner');
  brush.set('HB', '#E0A800', 0.8);
  brush.line(caseX + 18, caseY + 6, caseX + 18, caseY + caseH - 6);
  brush.line(caseX + 36, caseY + 6, caseX + 36, caseY + caseH - 6);
  // Wheels — spokes rotate with the walk phase.
  [caseX + 9, caseX + caseW - 9].forEach(function (wx) {
    var wy = caseY + caseH + 5;
    brush.fill('#333333', 255); brush.noStroke();
    brush.circle(wx, wy, 7);
    var sa = phase * 360;
    var sr = sa * Math.PI / 180;
    brush.set('HB', '#FFFFFF', 0.7);
    brush.line(wx - 5 * Math.cos(sr), wy - 5 * Math.sin(sr),
               wx + 5 * Math.cos(sr), wy + 5 * Math.sin(sr));
  });

  // ---- Girl ----
  // Bigger than the first render (she read as a doll next to the
  // suitcase). Limbs use the solid 'marker' brush — the 'HB'
  // pencil renders as scattered dots at this weight.
  var hipY = groundY - 84 + bob;
  var shoulderY = hipY - 52;
  // Legs — swing in opposition.
  brush.set('marker', '#3E5C76', 2.4);
  var frontFoot = [cx + swing * 20, groundY - (1 - Math.abs(swing)) * 4];
  var backFoot = [cx - swing * 20, groundY - (1 - Math.abs(swing)) * 4];
  brush.line(cx, hipY, frontFoot[0], frontFoot[1]);
  brush.line(cx, hipY, backFoot[0], backFoot[1]);
  // Shoes.
  brush.fill('#C0392B', 255); brush.noStroke();
  brush.circle(frontFoot[0] + 5, frontFoot[1], 7);
  brush.circle(backFoot[0] - 5, backFoot[1], 7);
  // Dress — flares with the walk.
  var flare = 10 + Math.abs(swing) * 7;
  brush.fill('#F472A0', 225); brush.noStroke();
  brush.polygon([
    [cx - 16, shoulderY], [cx + 16, shoulderY],
    [cx + 16 + flare, hipY + 14], [cx - 16 - flare, hipY + 14]
  ]);
  // Back arm — swings opposite the front leg.
  brush.set('marker', '#E8A06A', 1.8);
  brush.line(cx - 11, shoulderY + 10, cx - 26, shoulderY + 40 - swing * 14);
  // Front arm — reaching back to the suitcase handle.
  brush.line(cx + 11, shoulderY + 10, hand[0], hand[1]);
  // Head.
  var head = [cx, shoulderY - 24];
  brush.fill('#EFB98A', 255); brush.noStroke();
  brush.circle(head[0], head[1], 20);
  brush.fill('#333333', 255); brush.noStroke();
  brush.circle(head[0] - 6, head[1] - 2, 2);
  brush.circle(head[0] + 6, head[1] - 2, 2);
  brush.set('2B', '#8A5A3B', 1);
  brush.arc(head[0], head[1] + 4, 8, 20, 160);
  // Hair + ponytail swinging against the walk.
  brush.set('2B', '#5B3A29', 1.6);
  brush.spline([
    [head[0] - 15, head[1] - 10],
    [head[0] - 28 - swing * 9, head[1] + 2],
    [head[0] - 34 - swing * 11, head[1] + 14]
  ]);
  brush.set('2B', '#5B3A29', 1.4);
  brush.arc(head[0], head[1], 20, 100, 260);
  // Straw hat — brim + crown, darker gold so it reads against the sky.
  brush.fill('#D9A441', 245); brush.noStroke();
  brush.rect(head[0] - 26, head[1] - 16, 52, 8, 'corner');
  brush.circle(head[0], head[1] - 16, 13);

  brush.pop();
  brush.render();

  var done = document.createElement('div');
  done.id = 'done';
  document.body.appendChild(done);
})();
