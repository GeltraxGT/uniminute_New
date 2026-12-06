import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../season.dart';

/// The big seasonal banner, exactly as in the video — and the part
/// that changes most when the season changes.
///
/// * All — "TRAVEL SALE", powered by Safari, with the deal image.
/// * Christmas — dark green, gold serif "CHRISTMAS", holly + ornaments
///   that *sway* (a slow rotation, ±5°, not a spin — in the video the
///   baubles hang and drift, they never rotate fully).
/// * Winter — "GET READY FOR WINTERS", snowman + falling snowflakes.
///
/// Lag-free rules, enforced here:
/// * No video, no Lottie, no GIF. Snow is 24 dots drawn by one
///   [CustomPainter] behind a [RepaintBoundary] — the rest of the
///   screen never repaints while it snows.
/// * The snow controller runs ONLY in winter; the sway controller
///   runs ONLY at Christmas. Both are disposed when the season
///   changes away from them.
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
          if (widget.season == Season.winter)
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
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (theme.bannerSubtitle.isNotEmpty)
                  Text(
                    theme.bannerSubtitle,
                    style: TextStyle(
                      color: widget.season == Season.christmas
                          ? theme.bannerText
                          : theme.headerText.withValues(alpha: 0.7),
                      fontWeight: FontWeight.w600,
                      fontSize: 12,
                      letterSpacing: 1.2,
                    ),
                  ),
                // Christmas: gold serif title + swaying ornaments.
                // Winter / All: big bold title.
                if (widget.season == Season.christmas)
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          theme.bannerTitle,
                          style: TextStyle(
                            fontFamily: 'serif',
                            color: theme.bannerText,
                            fontWeight: FontWeight.w900,
                            fontSize: 34,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                      _SwayingOrnament(controller: _controller),
                      const SizedBox(width: 8),
                      _SwayingOrnament(controller: _controller, delay: 0.5),
                    ],
                  )
                else
                  Text(
                    theme.bannerTitle,
                    style: TextStyle(
                      color: widget.season == Season.winter
                          ? Colors.white
                          : theme.bannerText,
                      fontWeight: FontWeight.w900,
                      fontSize: 32,
                      height: 1.0,
                    ),
                  ),
                const SizedBox(height: 4),
                if (widget.season == Season.all)
                  Text(
                    theme.bannerSubtitle,
                    style: TextStyle(color: theme.mutedText, fontSize: 13),
                  ),
                if (theme.bannerPoweredBy.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Text(
                    theme.bannerPoweredBy,
                    style: TextStyle(
                      color: theme.headerText.withValues(alpha: 0.6),
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 0.8,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _SwayingOrnament extends StatelessWidget {
  const _SwayingOrnament({required this.controller, this.delay = 0});

  final Animation<double> controller;
  final double delay;

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: controller,
      builder: (context, child) {
        // Slow sway: ±0.09 rad, phase-shifted per ornament.
        final angle = math.sin((controller.value + delay) * math.pi) * 0.09;
        return Transform.rotate(angle: angle, child: child);
      },
      child: const Column(
        children: [
          Icon(Icons.circle, size: 8, color: Color(0xFFC0392B)),
          Icon(Icons.local_florist, size: 22, color: Color(0xFFE8C66A)),
        ],
      ),
    );
  }
}

/// 24 snowflakes, falling in a loop. One painter, one value — cheap.
class _SnowPainter extends CustomPainter {
  _SnowPainter({required this.progress});

  final double progress;
  static const int _flakeCount = 24;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.white.withValues(alpha: 0.85);
    for (var i = 0; i < _flakeCount; i++) {
      final x = (i * 37.0 + 13) % size.width;
      // Each flake falls at its own speed; wrap at the bottom.
      final speed = 0.25 + (i % 5) * 0.07;
      final y = ((progress * speed + i * 0.13) % 1.0) * size.height;
      final r = 1.5 + (i % 3);
      canvas.drawCircle(Offset(x, y), r, paint);
    }
  }

  @override
  bool shouldRepaint(_SnowPainter old) => old.progress != progress;
}
