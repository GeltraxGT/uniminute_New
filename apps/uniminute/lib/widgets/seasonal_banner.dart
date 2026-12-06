import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../season.dart';
import 'character_animation.dart';

/// The big seasonal banner — the homepage's focal point.
///
/// FIXES (2026-12-06, from the user's simulator screenshots):
/// 1. The All subtitle ("Up to 70% off…") was printed TWICE — once
///    at the top and once under the title. Now the top subtitle
///    shows only for Christmas/Winter; All shows it once, under
///    the title.
/// 2. Winter: white "WINTERS" on pale blue, with snowflakes falling
///    *over* the letters ("W1NTERS"). The banner blue is darker
///    now (see season.dart), the title has a shadow, and the flakes
///    are smaller, fewer (18) and dimmer — they read as snow behind
///    the text, not noise on it.
/// 3. Christmas ornaments were flower icons. They are now real
///    baubles — a string, a red/gold ball with a highlight — that
///    sway from their hanging point (rotation pivot at the top).
/// 4. The banner finally has the character animation the user
///    asked for. Winter (waving snowman) and Christmas (bouncing
///    gift box) are still CustomPainter characters from
///    character_animation.dart. But All now shows the REAL
///    p5.brush animation: `assets/images/travel_girl.gif`, the
///    48-frame render of the p5.brush sketch in
///    `assets/animations/p5-travel-girl/` — re-rendered WITHOUT
///    the baked-in title, because Flutter draws the title.
///    (The Flutter-drawn TravelCharacter in character_animation.dart
///    is kept as a fallback / for tests of the painter itself.)
class SeasonalBanner extends StatefulWidget {
  const SeasonalBanner({super.key, required this.season, required this.theme});

  final Season season;
  final SeasonalTheme theme;

  @override
  State<SeasonalBanner> createState() => _SeasonalBannerState();
}

class _SeasonalBannerState extends State<SeasonalBanner>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 2),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = widget.theme;
    final isChristmas = widget.season == Season.christmas;
    final isWinter = widget.season == Season.winter;
    return AnimatedContainer(
      duration: const Duration(milliseconds: 600),
      curve: Curves.easeInOut,
      decoration: BoxDecoration(
        color: theme.bannerBackground,
        borderRadius: BorderRadius.circular(16),
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          if (isWinter)
            Positioned.fill(
              child: RepaintBoundary(
                child: AnimatedBuilder(
                  animation: _controller,
                  builder: (context, child) => CustomPaint(
                    painter: _SnowPainter(progress: _controller.value),
                  ),
                ),
              ),
            ),
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 14, 8, 14),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Top subtitle: Christmas + Winter only.
                      // All prints its subtitle once, under the title.
                      if (!isChristmas && widget.season != Season.all &&
                          theme.bannerSubtitle.isNotEmpty)
                        Text(
                          theme.bannerSubtitle,
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.9),
                            fontWeight: FontWeight.w600,
                            fontSize: 12,
                            letterSpacing: 1.2,
                          ),
                        ),
                      if (isChristmas)
                        Text(
                          theme.bannerSubtitle,
                          style: TextStyle(
                            color: theme.bannerText,
                            fontWeight: FontWeight.w600,
                            fontSize: 12,
                            letterSpacing: 1.2,
                          ),
                        ),
                      // Title + swaying baubles (Christmas).
                      if (isChristmas)
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              child: Text(
                                theme.bannerTitle,
                                style: TextStyle(
                                  fontFamily: 'serif',
                                  color: theme.bannerText,
                                  fontWeight: FontWeight.w900,
                                  fontSize: 30,
                                  letterSpacing: 0.5,
                                ),
                              ),
                            ),
                            _Bauble(
                              controller: _controller,
                              color: const Color(0xFFC0392B),
                            ),
                            const SizedBox(width: 6),
                            _Bauble(
                              controller: _controller,
                              delay: 0.5,
                              color: const Color(0xFFE8C66A),
                            ),
                          ],
                        )
                      else
                        Text(
                          theme.bannerTitle,
                          style: TextStyle(
                            color: isWinter ? Colors.white : theme.bannerText,
                            fontWeight: FontWeight.w900,
                            fontSize: 30,
                            height: 1.0,
                            shadows: isWinter
                                ? [
                                    const Shadow(
                                      color: Color(0x40000000),
                                      offset: Offset(0, 2),
                                      blurRadius: 4,
                                    ),
                                  ]
                                : null,
                          ),
                        ),
                      const SizedBox(height: 4),
                      if (widget.season == Season.all)
                        Text(
                          theme.bannerSubtitle,
                          style: TextStyle(
                              color: theme.mutedText, fontSize: 13),
                        ),
                      if (theme.bannerPoweredBy.isNotEmpty) ...[
                        const SizedBox(height: 8),
                        Text(
                          theme.bannerPoweredBy,
                          style: TextStyle(
                            color: isWinter
                                ? Colors.white.withValues(alpha: 0.85)
                                : theme.headerText.withValues(alpha: 0.6),
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            letterSpacing: 0.8,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
                const SizedBox(width: 4),
                // The character — the banner's one focal point.
                switch (widget.season) {
                  // The real p5.brush render (GIF, no baked-in title).
                  // Its sky is the same #BFE0F2 as the banner, so the
                  // letterbox blends invisibly.
                  Season.all => ClipRRect(
                      borderRadius: BorderRadius.circular(12),
                      child: Image.asset(
                        'assets/images/travel_girl.gif',
                        key: const Key('travel-girl-gif'),
                        width: 150,
                        height: 118,
                        fit: BoxFit.contain,
                        gaplessPlayback: true,
                        cacheWidth: 480,
                      ),
                    ),
                  Season.winter => const Padding(
                      padding: EdgeInsets.only(top: 8),
                      child: SnowmanCharacter(),
                    ),
                  Season.christmas => const Padding(
                      padding: EdgeInsets.only(top: 18),
                      child: GiftBoxCharacter(),
                    ),
                },
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// A real bauble: a string from the top, a ball with a highlight.
/// Sways ±0.09 rad around its hanging point (pivot at the top, so
/// it swings like a pendulum, not a spinner).
class _Bauble extends StatelessWidget {
  const _Bauble({required this.controller, this.delay = 0, required this.color});

  final Animation<double> controller;
  final double delay;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: controller,
      builder: (context, child) {
        final angle = math.sin((controller.value + delay) * math.pi) * 0.09;
        return Transform.rotate(
          angle: angle,
          alignment: Alignment.topCenter,
          child: child,
        );
      },
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(width: 1.5, height: 12, color: Colors.white70),
          Container(
            width: 6,
            height: 4,
            decoration: BoxDecoration(
              color: const Color(0xFFE8C66A),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          Stack(
            children: [
              Container(
                width: 20,
                height: 20,
                decoration: BoxDecoration(
                  color: color,
                  shape: BoxShape.circle,
                ),
              ),
              Positioned(
                left: 4,
                top: 3,
                child: Container(
                  width: 6,
                  height: 6,
                  decoration: const BoxDecoration(
                    color: Colors.white70,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// 18 small, dim snowflakes — snow *behind* the text, not on it.
class _SnowPainter extends CustomPainter {
  _SnowPainter({required this.progress});

  final double progress;
  static const int _flakeCount = 18;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.white.withValues(alpha: 0.6);
    for (var i = 0; i < _flakeCount; i++) {
      final x = (i * 41.0 + 13) % size.width;
      final speed = 0.25 + (i % 5) * 0.07;
      final y = ((progress * speed + i * 0.13) % 1.0) * size.height;
      final r = 1.0 + (i % 3) * 0.5;
      canvas.drawCircle(Offset(x, y), r, paint);
    }
  }

  @override
  bool shouldRepaint(_SnowPainter old) => old.progress != progress;
}
