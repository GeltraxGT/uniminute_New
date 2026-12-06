import 'package:flutter/material.dart';
import '../catalog.dart';
import '../season.dart';

/// The 2–3 column category grid from the video.
///
/// BUG FIXES (2026-12-06, from the user's simulator screenshots):
/// 1. The discount pill was `Positioned` over the tile top, wider
///    than the tile — "Minimum 30% OFF" overflowed the tile edge
///    and Flutter painted the yellow/black `RIGHT OVERFLOW` stripe.
///    The pill is now *in-flow*: first row of the tile, wrapped in
///    a [FittedBox] (scaleDown), so a long label shrinks to fit
///    instead of overflowing. Nothing is positioned over the title.
/// 2. Tile titles ("Fashion Basics & Utilities") clipped mid-word.
///    Title is now 12 px, 2 lines, in a tile whose aspect ratio
///    matches the real layout (All: 2 cols in a 300 px row → 0.75).
/// 3. Stagger is 50 ms per item, not 80 ms — the 12-principles
///    skill caps stagger at 50 ms (`physics-no-excessive-stagger`).
/// 4. Tiles now press-scale to 0.97 (`physics-active-state`).
class CategoryGrid extends StatelessWidget {
  const CategoryGrid({
    super.key,
    required this.categories,
    required this.theme,
    required this.season,
  });

  final List<CategoryTile> categories;
  final SeasonalTheme theme;
  final Season season;

  @override
  Widget build(BuildContext context) {
    final columns = season == Season.all ? 2 : 3;
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: columns,
        mainAxisSpacing: 10,
        crossAxisSpacing: 10,
        // All: 2 cols share a 300 px-high row → tiles are taller
        // than wide. 3-col seasons are closer to square.
        childAspectRatio: columns == 2 ? 0.72 : 0.82,
      ),
      itemCount: categories.length,
      itemBuilder: (context, index) {
        final tile = categories[index];
        return TweenAnimationBuilder<double>(
          key: ValueKey('${season.name}-${tile.title}'),
          tween: Tween(begin: 0, end: 1),
          duration: Duration(milliseconds: 300 + index * 50),
          curve: Curves.easeOut,
          builder: (context, value, child) => Opacity(
            opacity: value,
            child: Transform.translate(
              offset: Offset(0, 12 * (1 - value)),
              child: child,
            ),
          ),
          child: _Pressable(
            child: _Tile(tile: tile, theme: theme, season: season),
          ),
        );
      },
    );
  }
}

/// Press feedback, 12-principles `physics-active-state`:
/// scale 0.97 while pressed, back on release. 160 ms, ease-out.
class _Pressable extends StatefulWidget {
  const _Pressable({required this.child});
  final Widget child;
  @override
  State<_Pressable> createState() => _PressableState();
}

class _PressableState extends State<_Pressable> {
  var _pressed = false;
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => setState(() => _pressed = true),
      onTapUp: (_) => setState(() => _pressed = false),
      onTapCancel: () => setState(() => _pressed = false),
      child: AnimatedScale(
        scale: _pressed ? 0.97 : 1,
        duration: const Duration(milliseconds: 160),
        curve: Curves.easeOut,
        child: widget.child,
      ),
    );
  }
}

class _Tile extends StatelessWidget {
  const _Tile({required this.tile, required this.theme, required this.season});

  final CategoryTile tile;
  final SeasonalTheme theme;
  final Season season;

  @override
  Widget build(BuildContext context) {
    final isChristmas = season == Season.christmas;
    return Container(
      decoration: BoxDecoration(
        color: theme.tileBackground,
        borderRadius: BorderRadius.circular(14),
      ),
      clipBehavior: Clip.antiAlias,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(8, 8, 8, 8),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            // Discount pill, in-flow at the top. FittedBox scales
            // a long label down to the tile width — never overflows.
            if (tile.discountLabel != null) ...[
              _DiscountPill(label: tile.discountLabel!),
              const SizedBox(height: 6),
            ],
            SizedBox(
              height: 30,
              child: Text(
                tile.title,
                textAlign: TextAlign.center,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontWeight: FontWeight.w700,
                  fontSize: 12,
                  height: 1.2,
                  color: isChristmas ? Colors.white : theme.headerText,
                ),
              ),
            ),
            const SizedBox(height: 4),
            Expanded(
              child: tile.image != null
                  ? ClipRRect(
                      borderRadius: BorderRadius.circular(8),
                      child: Image.asset(
                        tile.image!,
                        fit: BoxFit.cover,
                        width: double.infinity,
                        cacheWidth: 320,
                      ),
                    )
                  : Icon(
                      tile.icon,
                      size: 42,
                      color: isChristmas
                          ? const Color(0xFFE8C66A)
                          : theme.accent,
                    ),
            ),
          ],
        ),
      ),
    );
  }
}

/// One pill, two tones ("Minimum" dark + "30% OFF" yellow), drawn
/// as a single shrink-to-fit row. Slides down on entry, 350 ms.
class _DiscountPill extends StatefulWidget {
  const _DiscountPill({required this.label});
  final String label;
  @override
  State<_DiscountPill> createState() => _DiscountPillState();
}

class _DiscountPillState extends State<_DiscountPill>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 350),
    )..forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final parts = widget.label.split(' ');
    final isSplit = widget.label.startsWith('Up to') ||
        widget.label.startsWith('Minimum');
    final first = isSplit ? parts.sublist(0, parts.length - 2).join(' ') : '';
    final last =
        isSplit ? parts.sublist(parts.length - 2).join(' ') : widget.label;
    return SlideTransition(
      position: Tween<Offset>(
        begin: const Offset(0, -1),
        end: Offset.zero,
      ).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOut)),
      child: FittedBox(
        fit: BoxFit.scaleDown,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (first.isNotEmpty)
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                decoration: const BoxDecoration(
                  color: Color(0xFF17221D),
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(10),
                    bottomLeft: Radius.circular(10),
                  ),
                ),
                child: Text(
                  first,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 9,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
              decoration: BoxDecoration(
                color: const Color(0xFFFFC531),
                borderRadius: BorderRadius.only(
                  topRight: const Radius.circular(10),
                  bottomRight: const Radius.circular(10),
                  topLeft: first.isEmpty ? const Radius.circular(10) : Radius.zero,
                  bottomLeft: first.isEmpty ? const Radius.circular(10) : Radius.zero,
                ),
              ),
              child: Text(
                last,
                style: const TextStyle(
                  color: Color(0xFF17221D),
                  fontSize: 9,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
