import 'package:flutter/material.dart';
import '../catalog.dart';
import '../season.dart';

/// The 2–3 column category grid from the video.
///
/// * All: 2×2 — Luggage, Fashion, Backpacks, Munchies, each with a
///   discount pill that *slides down from the top edge* of the tile,
///   overlapping it (in the video the "Minimum 30% OFF" pill sits
///   half-on, half-off the tile).
/// * Christmas: 3×2 red tiles, no discount pill — the red + gold is
///   the decoration.
/// * Winter: 3×2 icy tiles, same layout, different palette.
///
/// Entrance: tiles fade + slide up staggered (80 ms apart) whenever
/// the season changes. Cheap: one [TweenAnimationBuilder] per tile,
/// no controller per tile.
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
        childAspectRatio: columns == 2 ? 1.15 : 0.85,
      ),
      itemCount: categories.length,
      itemBuilder: (context, index) {
        final tile = categories[index];
        return TweenAnimationBuilder<double>(
          key: ValueKey('${season.name}-${tile.title}'),
          tween: Tween(begin: 0, end: 1),
          duration: Duration(milliseconds: 350 + index * 80),
          curve: Curves.easeOut,
          builder: (context, value, child) => Opacity(
            opacity: value,
            child: Transform.translate(
              offset: Offset(0, 12 * (1 - value)),
              child: child,
            ),
          ),
          child: _Tile(tile: tile, theme: theme, season: season),
        );
      },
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
        color: isChristmas ? theme.tileBackground : theme.tileBackground,
        borderRadius: BorderRadius.circular(14),
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(10, 10, 10, 8),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                Text(
                  tile.title,
                  textAlign: TextAlign.center,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 13,
                    color: isChristmas ? Colors.white : theme.headerText,
                  ),
                ),
                const SizedBox(height: 6),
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
                          size: 44,
                          color: isChristmas
                              ? const Color(0xFFE8C66A)
                              : theme.accent,
                        ),
                ),
              ],
            ),
          ),
          // Discount pill sliding in from the top, overlapping the tile.
          if (tile.discountLabel != null)
            Positioned(
              top: 0,
              left: 0,
              right: 0,
              child: _DiscountPill(label: tile.discountLabel!),
            ),
        ],
      ),
    );
  }
}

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
    // "Up to" on dark, "60% OFF" on yellow — exactly the video's pill.
    final parts = widget.label.split(' ');
    final isUpTo = widget.label.startsWith('Up to') ||
        widget.label.startsWith('Minimum');
    final first = isUpTo ? parts.sublist(0, parts.length - 2).join(' ') : '';
    final last = isUpTo ? parts.sublist(parts.length - 2).join(' ') : widget.label;
    return SlideTransition(
      position: Tween<Offset>(
        begin: const Offset(0, -1),
        end: Offset.zero,
      ).animate(CurvedAnimation(parent: _controller, curve: Curves.easeOut)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          if (first.isNotEmpty)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
              decoration: const BoxDecoration(
                color: Color(0xFF17221D),
                borderRadius: BorderRadius.only(
                  topLeft: Radius.circular(14),
                  bottomRight: Radius.circular(8),
                ),
              ),
              child: Text(
                first,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 10,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
            decoration: const BoxDecoration(
              color: Color(0xFFFFC531),
              borderRadius: BorderRadius.only(
                topRight: Radius.circular(14),
                bottomLeft: Radius.circular(8),
              ),
            ),
            child: Text(
              last,
              style: const TextStyle(
                color: Color(0xFF17221D),
                fontSize: 10,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
