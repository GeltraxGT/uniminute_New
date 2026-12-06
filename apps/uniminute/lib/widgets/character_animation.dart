import 'dart:math' as math;
import 'package:flutter/material.dart';

/// Proper character animation, built from scratch in Flutter.
///
/// Why from scratch, not p5.brush (the user named it):
/// p5.brush is a p5.js / WebGL2 library — it needs `p5.min.js` +
/// `p5.brush.js` in a browser page (see `~/workspace/p5.brush/`).
/// There is no Flutter binding for it. Running it inside the app
/// would mean a WebView + p5.js + WebGL canvas — heavy, and it
/// breaks the user's lag-free rule (no video, no web content).
/// So the characters below are drawn with [CustomPainter] — one
/// painter, one controller, one [RepaintBoundary] each — with a
/// p5.brush-inspired hand-drawn look: every shape is filled, then
/// re-stroked once, slightly offset, at low alpha, like a brush
/// going over its own line twice.
///
/// The animation follows the two skills the user asked for:
/// * `local-12-principles-of-animation`: squash & stretch kept
///   inside 0.95–1.05 (`physics-subtle-deformation`), entrances
///   ease-out and under 300 ms (`timing-under-300ms`), stagger
///   50 ms (`physics-no-excessive-stagger`), one focal point per
///   banner (`staging-one-focal-point` — the character is it).
/// * `motion_design`: transform/opacity only, no layout animation;
///   the walk cycle is a sine (ease-in-out), never linear
///   (`easing-no-linear-motion`); reduced motion is gated —
///   when the OS asks for it, the characters freeze in a static
///   pose instead of looping (`MediaQuery.disableAnimations`).
///
/// Characters:
/// * [TravelCharacter] — the girl with the yellow suitcase from
///   the Blinkit "TRAVEL SALE" banner (the user's 4th screenshot):
///   straw hat, pink dress, ponytail, walking with a bob, legs
///   and arms swinging in opposition, suitcase bouncing on
///   spinning wheels, sun pulsing, clouds drifting, green hill.
/// * [SnowmanCharacter] — Winter banner: bobbing snowman, waving
///   stick arm, fluttering scarf.
/// * [GiftBoxCharacter] — Christmas banner: red gift box that
///   bounces and squashes on landing, bow on top.
class TravelCharacter extends StatefulWidget {
  const TravelCharacter({super.key, this.width = 150, this.height = 118});
  final double width;
  final double height;
  @override
  State<TravelCharacter> createState() => _TravelCharacterState();
}

class _TravelCharacterState extends State<TravelCharacter>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1100),
    );
    if (!WidgetsBinding.instance.platformDispatcher.accessibilityFeatures
        .disableAnimations) {
      _controller.repeat();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduced = MediaQuery.of(context).disableAnimations;
    return RepaintBoundary(
      child: SizedBox(
        width: widget.width,
        height: widget.height,
        child: AnimatedBuilder(
          animation: _controller,
          builder: (context, child) => CustomPaint(
            painter: _TravelGirlPainter(
              phase: reduced ? 0.25 : _controller.value,
            ),
          ),
        ),
      ),
    );
  }
}

class SnowmanCharacter extends StatefulWidget {
  const SnowmanCharacter({super.key, this.width = 76, this.height = 92});
  final double width;
  final double height;
  @override
  State<SnowmanCharacter> createState() => _SnowmanCharacterState();
}

class _SnowmanCharacterState extends State<SnowmanCharacter>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1600),
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduced = MediaQuery.of(context).disableAnimations;
    return RepaintBoundary(
      child: SizedBox(
        width: widget.width,
        height: widget.height,
        child: AnimatedBuilder(
          animation: _controller,
          builder: (context, child) => CustomPaint(
            painter: _SnowmanPainter(
              phase: reduced ? 0.25 : _controller.value,
            ),
          ),
        ),
      ),
    );
  }
}

class GiftBoxCharacter extends StatefulWidget {
  const GiftBoxCharacter({super.key, this.width = 72, this.height = 72});
  final double width;
  final double height;
  @override
  State<GiftBoxCharacter> createState() => _GiftBoxCharacterState();
}

class _GiftBoxCharacterState extends State<GiftBoxCharacter>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduced = MediaQuery.of(context).disableAnimations;
    return RepaintBoundary(
      child: SizedBox(
        width: widget.width,
        height: widget.height,
        child: AnimatedBuilder(
          animation: _controller,
          builder: (context, child) => CustomPaint(
            painter: _GiftBoxPainter(
              phase: reduced ? 0.0 : _controller.value,
            ),
          ),
        ),
      ),
    );
  }
}

// ------------------------------------------------------------------
// Brush helpers: fill a shape, then re-stroke it once, offset by
// 1 px at low alpha — the hand-drawn double-stroke from p5.brush.
// ------------------------------------------------------------------

void _brushFill(Canvas canvas, Path path, Color color) {
  canvas.drawPath(path, Paint()..color = color);
  canvas.save();
  canvas.translate(1, 1);
  canvas.drawPath(
    path,
    Paint()
      ..color = color.withValues(alpha: 0.18)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.2,
  );
  canvas.restore();
}

void _brushCircle(Canvas canvas, Offset center, double radius, Color color) {
  canvas.drawCircle(center, radius, Paint()..color = color);
  canvas.drawCircle(
    center + const Offset(1, 1),
    radius,
    Paint()
      ..color = color.withValues(alpha: 0.18)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.2,
  );
}

Path _roundRect(Offset topLeft, double w, double h, double r) {
  return Path()
    ..addRRect(RRect.fromRectAndRadius(
      Rect.fromLTWH(topLeft.dx, topLeft.dy, w, h),
      Radius.circular(r),
    ));
}

// ------------------------------------------------------------------
// Travel girl with suitcase.
// ------------------------------------------------------------------

class _TravelGirlPainter extends CustomPainter {
  _TravelGirlPainter({required this.phase});
  final double phase;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final t = phase * 2 * math.pi;
    final swing = math.sin(t); // -1..1, legs/arms
    final bob = math.sin(t) * 1.6; // body bob, ease-in-out sine
    final groundY = h * 0.88;

    // Sun — pulsing, top right.
    final sunR = w * 0.085 * (1 + 0.04 * math.sin(t));
    _brushCircle(canvas, Offset(w * 0.84, h * 0.16), sunR,
        const Color(0xFFFFD76A));
    for (var i = 0; i < 8; i++) {
      final a = i * math.pi / 4 + t * 0.05;
      final p1 = Offset(w * 0.84 + math.cos(a) * (sunR + 3),
          h * 0.16 + math.sin(a) * (sunR + 3));
      final p2 = Offset(w * 0.84 + math.cos(a) * (sunR + 8),
          h * 0.16 + math.sin(a) * (sunR + 8));
      canvas.drawLine(
          p1, p2, Paint()..color = const Color(0xFFFFD76A)..strokeWidth = 2);
    }

    // Clouds — drifting slowly (one walk cycle = a few px).
    _cloud(canvas, Offset((w * 0.08 + phase * 26) % (w * 0.9), h * 0.12), w);
    _cloud(canvas, Offset((w * 0.45 + phase * 18) % (w * 0.9), h * 0.05), w);

    // Green hill.
    final hill = Path()
      ..moveTo(0, groundY + h * 0.04)
      ..quadraticBezierTo(w * 0.5, groundY - h * 0.16, w, groundY + h * 0.02)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    _brushFill(canvas, hill, const Color(0xFF7BC96F));
    // Two little flowers on the hill.
    _flower(canvas, Offset(w * 0.12, groundY - h * 0.03), const Color(0xFFFF8FB3));
    _flower(canvas, Offset(w * 0.9, groundY - h * 0.06), const Color(0xFFFFFFFF));

    // ---- Suitcase (behind the girl's pulling arm) ----
    final caseX = w * 0.62;
    final caseY = groundY - h * 0.30 - (swing.abs() * 1.5);
    final caseW = w * 0.20;
    final caseH = h * 0.30;
    // Handle: from the girl's hand to the case top.
    final hand = Offset(w * 0.47, groundY - h * 0.52 + bob);
    canvas.drawLine(
      hand,
      Offset(caseX + caseW * 0.3, caseY + 2),
      Paint()
        ..color = const Color(0xFF5B4636)
        ..strokeWidth = 2.5
        ..strokeCap = StrokeCap.round,
    );
    _brushFill(canvas, _roundRect(Offset(caseX, caseY), caseW, caseH, 5),
        const Color(0xFFFFC531));
    // Case ribs.
    for (var i = 1; i <= 2; i++) {
      canvas.drawLine(
        Offset(caseX + caseW * i / 3, caseY + 4),
        Offset(caseX + caseW * i / 3, caseY + caseH - 4),
        Paint()..color = const Color(0xFFE0A800)..strokeWidth = 1.5,
      );
    }
    // Wheels — spokes rotate with the walk phase.
    for (final wx in [caseX + 4, caseX + caseW - 4]) {
      final wy = caseY + caseH + 2;
      _brushCircle(canvas, Offset(wx, wy), 3.5, const Color(0xFF333333));
      canvas.drawLine(
        Offset(wx - 2.5 * math.cos(t), wy - 2.5 * math.sin(t)),
        Offset(wx + 2.5 * math.cos(t), wy + 2.5 * math.sin(t)),
        Paint()..color = Colors.white..strokeWidth = 1,
      );
    }

    // ---- Girl ----
    final cx = w * 0.38;
    final hipY = groundY - h * 0.34 + bob;
    final shoulderY = hipY - h * 0.20;
    // Legs — swing in opposition, squash kept inside 0.95–1.05.
    final legPaint = Paint()
      ..color = const Color(0xFF3E5C76)
      ..strokeWidth = 5
      ..strokeCap = StrokeCap.round;
    final frontFoot = Offset(
        cx + swing * 8, groundY - (1 - swing.abs()) * 2);
    final backFoot = Offset(
        cx - swing * 8, groundY - (1 - swing.abs()) * 2);
    canvas.drawLine(Offset(cx, hipY), frontFoot, legPaint);
    canvas.drawLine(Offset(cx, hipY), backFoot, legPaint);
    // Shoes.
    _brushCircle(canvas, frontFoot + const Offset(2, 0), 3,
        const Color(0xFFC0392B));
    _brushCircle(canvas, backFoot + const Offset(-2, 0), 3,
        const Color(0xFFC0392B));
    // Dress — flares with the walk.
    final flare = 4 + swing.abs() * 3;
    final dress = Path()
      ..moveTo(cx - 7, shoulderY)
      ..lineTo(cx + 7, shoulderY)
      ..lineTo(cx + 7 + flare, hipY + 6)
      ..quadraticBezierTo(cx, hipY + 12, cx - 7 - flare, hipY + 6)
      ..close();
    _brushFill(canvas, dress, const Color(0xFFF472A0));
    // Back arm — swings opposite the front leg.
    canvas.drawLine(
      Offset(cx - 5, shoulderY + 4),
      Offset(cx - 12, shoulderY + 16 - swing * 6),
      Paint()
        ..color = const Color(0xFFF2C09A)
        ..strokeWidth = 4.5
        ..strokeCap = StrokeCap.round,
    );
    // Front arm — reaching back to the suitcase handle.
    canvas.drawLine(
      Offset(cx + 5, shoulderY + 4),
      hand,
      Paint()
        ..color = const Color(0xFFF2C09A)
        ..strokeWidth = 4.5
        ..strokeCap = StrokeCap.round,
    );
    // Head.
    final headC = Offset(cx, shoulderY - h * 0.10);
    _brushCircle(canvas, headC, 9, const Color(0xFFF2C09A));
    // Hair + ponytail swinging against the walk.
    final ponyAngle = -swing * 0.5;
    canvas.drawLine(
      headC + const Offset(-7, -4),
      headC + Offset(-14 - ponyAngle * 6, 2 - ponyAngle * 4),
      Paint()
        ..color = const Color(0xFF5B3A29)
        ..strokeWidth = 4
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawArc(
      Rect.fromCircle(center: headC, radius: 9),
      math.pi,
      math.pi,
      true,
      Paint()..color = const Color(0xFF5B3A29),
    );
    // Straw hat.
    canvas.drawOval(
      Rect.fromCenter(center: headC + const Offset(0, -6), width: 24, height: 7),
      Paint()..color = const Color(0xFFE8C66A),
    );
    canvas.drawOval(
      Rect.fromCenter(center: headC + const Offset(0, -9), width: 13, height: 8),
      Paint()..color = const Color(0xFFE8C66A),
    );
  }

  void _cloud(Canvas canvas, Offset at, double w) {
    final paint = Paint()..color = Colors.white.withValues(alpha: 0.9);
    canvas.drawCircle(at, 7, paint);
    canvas.drawCircle(at + const Offset(9, 2), 5.5, paint);
    canvas.drawCircle(at + const Offset(-9, 2), 5, paint);
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(at.dx - 13, at.dy, 26, 7),
        const Radius.circular(3.5),
      ),
      paint,
    );
  }

  void _flower(Canvas canvas, Offset at, Color color) {
    final paint = Paint()..color = color;
    for (var i = 0; i < 5; i++) {
      final a = i * 2 * math.pi / 5;
      canvas.drawCircle(
          at + Offset(math.cos(a) * 3, math.sin(a) * 3), 1.8, paint);
    }
    canvas.drawCircle(at, 1.6, Paint()..color = const Color(0xFFFFC531));
  }

  @override
  bool shouldRepaint(_TravelGirlPainter old) => old.phase != phase;
}

// ------------------------------------------------------------------
// Snowman.
// ------------------------------------------------------------------

class _SnowmanPainter extends CustomPainter {
  _SnowmanPainter({required this.phase});
  final double phase;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final t = phase * 2 * math.pi;
    final bob = math.sin(t) * 1.5;
    final cx = w * 0.5;
    final groundY = h * 0.94;

    // Body: two circles.
    _brushCircle(canvas, Offset(cx, groundY - h * 0.16 + bob), w * 0.26,
        Colors.white);
    _brushCircle(canvas, Offset(cx, groundY - h * 0.48 + bob), w * 0.19,
        Colors.white);
    // Buttons.
    for (var i = 0; i < 2; i++) {
      canvas.drawCircle(
          Offset(cx, groundY - h * (0.14 + i * 0.09) + bob),
          1.8,
          Paint()..color = const Color(0xFF333333));
    }
    // Scarf — tail flutters with the wave.
    final scarfY = groundY - h * 0.36 + bob;
    canvas.drawRRect(
      RRect.fromRectAndRadius(
          Rect.fromLTWH(cx - w * 0.20, scarfY, w * 0.40, 7),
          const Radius.circular(3.5)),
      Paint()..color = const Color(0xFFC0392B),
    );
    final flutter = math.sin(t) * 4;
    canvas.drawRRect(
      RRect.fromRectAndRadius(
          Rect.fromLTWH(cx + w * 0.08, scarfY + 4, 7, 14 + flutter.abs()),
          const Radius.circular(3)),
      Paint()..color = const Color(0xFFC0392B),
    );
    // Head, eyes, carrot nose, smile.
    final headC = Offset(cx, groundY - h * 0.62 + bob);
    _brushCircle(canvas, headC, w * 0.15, Colors.white);
    for (final dx in [-4.5, 4.5]) {
      canvas.drawCircle(headC + Offset(dx, -2), 1.6,
          Paint()..color = const Color(0xFF333333));
    }
    final nose = Path()
      ..moveTo(headC.dx + 2, headC.dy + 1)
      ..lineTo(headC.dx + 16, headC.dy + 3)
      ..lineTo(headC.dx + 2, headC.dy + 5)
      ..close();
    _brushFill(canvas, nose, const Color(0xFFED8936));
    // Top hat.
    canvas.drawRRect(
      RRect.fromRectAndRadius(
          Rect.fromLTWH(headC.dx - 9, headC.dy - 16, 18, 12),
          const Radius.circular(2)),
      Paint()..color = const Color(0xFF222222),
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(
          Rect.fromLTWH(headC.dx - 13, headC.dy - 5, 26, 4),
          const Radius.circular(2)),
      Paint()..color = const Color(0xFF222222),
    );
    // Waving stick arm — the wave, ±0.3 rad around the shoulder.
    final shoulder = Offset(cx - w * 0.16, groundY - h * 0.46 + bob);
    final wave = -0.9 + math.sin(t) * 0.35;
    final hand = shoulder +
        Offset(math.cos(wave) * 22, math.sin(wave) * 22);
    canvas.drawLine(
      shoulder,
      hand,
      Paint()
        ..color = const Color(0xFF5B4636)
        ..strokeWidth = 3
        ..strokeCap = StrokeCap.round,
    );
    // Other arm, resting.
    canvas.drawLine(
      Offset(cx + w * 0.16, groundY - h * 0.46 + bob),
      Offset(cx + w * 0.26, groundY - h * 0.30 + bob),
      Paint()
        ..color = const Color(0xFF5B4636)
        ..strokeWidth = 3
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(_SnowmanPainter old) => old.phase != phase;
}

// ------------------------------------------------------------------
// Gift box — bounces and squashes on landing.
// ------------------------------------------------------------------

class _GiftBoxPainter extends CustomPainter {
  _GiftBoxPainter({required this.phase});
  final double phase;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final t = phase * 2 * math.pi;
    // Bounce: up on sin, squash (0.97–1.03) as it lands.
    final lift = -math.sin(t).abs() * 8;
    final squashY = 1 - 0.03 * math.cos(t).abs();
    final squashX = 1 + 0.03 * math.cos(t).abs();
    final cx = w * 0.5;
    final groundY = h * 0.92;
    canvas.save();
    canvas.translate(cx, groundY + lift);
    canvas.scale(squashX, squashY);
    canvas.translate(-cx, -groundY);
    // Box.
    _brushFill(
        canvas,
        _roundRect(Offset(cx - 20, groundY - 26), 40, 26, 4),
        const Color(0xFFC0392B));
    // Lid.
    _brushFill(
        canvas,
        _roundRect(Offset(cx - 22, groundY - 32), 44, 8, 3),
        const Color(0xFFA93226));
    // Ribbon cross.
    canvas.drawRect(
        Rect.fromLTWH(cx - 3, groundY - 32, 6, 32),
        Paint()..color = const Color(0xFFE8C66A));
    // Bow — two loops that open a little at the top of the bounce.
    final bowOpen = 1 + math.sin(t).abs() * 0.25;
    for (final dir in [-1, 1]) {
      canvas.drawOval(
        Rect.fromCenter(
          center: Offset(cx + dir * 8, groundY - 36),
          width: 14 * bowOpen,
          height: 9,
        ),
        Paint()..color = const Color(0xFFE8C66A),
      );
    }
    canvas.restore();
    // Shadow — shrinks as the box rises.
    final shadowW = 30 * (1 - math.sin(t).abs() * 0.3);
    canvas.drawOval(
      Rect.fromCenter(
          center: Offset(cx, groundY + 2), width: shadowW, height: 5),
      Paint()..color = Colors.black.withValues(alpha: 0.15),
    );
  }

  @override
  bool shouldRepaint(_GiftBoxPainter old) => old.phase != phase;
}
