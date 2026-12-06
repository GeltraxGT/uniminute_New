import 'package:flutter/material.dart';
import '../catalog.dart';
import '../season.dart';
import '../widgets/category_grid.dart';
import '../widgets/product_rail.dart';
import '../widgets/rotating_deal_card.dart';
import '../widgets/seasonal_banner.dart';
import '../widgets/typing_search_bar.dart';

/// Uniminute home, inspired frame-by-frame by the Blinkit video.
///
/// Layout (top → bottom), exactly as in the video:
/// 1. Delivery header — "Uniminute in 12 minutes" + surge pill
///    (pulsing) + address. In the video the time flips 15 → 18 min
///    and a surge notice slides in at 0:16; here the surge notice
///    slides in when [surge] is on.
/// 2. Typing search bar — placeholder typed out, word by word.
/// 3. Season tabs — All / Christmas / Winter (+ Electronics, Beauty
///    as disabled-in-mock tabs, like the video's row). Tapping a tab
///    morphs the WHOLE page: background, banner, tiles, rails.
/// 4. Seasonal banner — Travel Sale / Christmas / Winters.
/// 5. Coupon strip — horizontal ₹250 / ₹550 OFF pills.
/// 6. Deals + categories — the rotating Travel Deals card on the
///    left, category tiles on the right (All), or a full grid
///    (Christmas / Winter, as in the video).
/// 7. Card offer strip — "Minimum 5% OFF …" (video's SBI strip).
/// 8. Product rail — Frequently bought / plum cakes / hot cocoa.
/// 9. Bottom nav — Home / Order Again / Categories / Cart + a
///    forest pill, mirroring the video's "district" pill.
///
/// Lag-free: no video, no network images, 4 local JPGs (~123 KB
/// total), one timer per auto-rotating widget, snow/ornament
/// controllers only alive in their season, ListView.builder rails.
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with SingleTickerProviderStateMixin {
  Season _season = seasonForDate(DateTime.now());
  bool _surge = true;
  int _navIndex = 0;
  late final AnimationController _surgePulse;

  @override
  void initState() {
    super.initState();
    _surgePulse = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1200),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _surgePulse.dispose();
    super.dispose();
  }

  void _selectSeason(Season season) {
    setState(() => _season = season);
  }

  @override
  Widget build(BuildContext context) {
    final theme = SeasonalTheme.of(_season);
    final catalog = SeasonCatalog.of(_season);
    final isDark = _season == Season.christmas;

    return AnimatedContainer(
      duration: const Duration(milliseconds: 600),
      curve: Curves.easeInOut,
      color: theme.background,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        body: SafeArea(
          bottom: false,
          child: Column(
            children: [
              Expanded(
                child: ListView(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                  children: [
                    _DeliveryHeader(
                      theme: theme,
                      surge: _surge,
                      pulse: _surgePulse,
                      onSurgeToggle: () => setState(() => _surge = !_surge),
                    ),
                    const SizedBox(height: 12),
                    TypingSearchBar(
                      hints: theme.searchHints,
                      onTap: () {},
                    ),
                    const SizedBox(height: 14),
                    _SeasonTabs(
                      season: _season,
                      theme: theme,
                      onSelect: _selectSeason,
                    ),
                    const SizedBox(height: 12),
                    SeasonalBanner(season: _season, theme: theme),
                    const SizedBox(height: 12),
                    _CouponStrip(theme: theme),
                    const SizedBox(height: 12),
                    if (_season == Season.all)
                      SizedBox(
                        height: 300,
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              flex: 1,
                              child: RotatingDealCard(deals: catalog.deals),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              flex: 2,
                              child: CategoryGrid(
                                categories: catalog.categories,
                                theme: theme,
                                season: _season,
                              ),
                            ),
                          ],
                        ),
                      )
                    else
                      CategoryGrid(
                        categories: catalog.categories,
                        theme: theme,
                        season: _season,
                      ),
                    const SizedBox(height: 12),
                    _OfferStrip(theme: theme, isDark: isDark),
                    const SizedBox(height: 18),
                    // Rails live on a white sheet, like the video's
                    // "Frequently bought" section below the blue fold.
                    Container(
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      color: theme.railBackground,
                      child: ProductRail(
                        title: catalog.railTitle,
                        products: catalog.railProducts,
                        accent: theme.accent,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Delivery in 12 minutes · LPU, Phagwara only',
                      textAlign: TextAlign.center,
                      style: TextStyle(color: theme.mutedText, fontSize: 12),
                    ),
                  ],
                ),
              ),
              _BottomNav(
                index: _navIndex,
                theme: theme,
                onSelect: (i) => setState(() => _navIndex = i),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DeliveryHeader extends StatelessWidget {
  const _DeliveryHeader({
    required this.theme,
    required this.surge,
    required this.pulse,
    required this.onSurgeToggle,
  });

  final SeasonalTheme theme;
  final bool surge;
  final Animation<double> pulse;
  final VoidCallback onSurgeToggle;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (surge)
          // Slides in at the top, like the video's 0:16 surge notice.
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.85),
              borderRadius: BorderRadius.circular(8),
            ),
            child: const Text(
              'Place an order above ₹499 to avoid surge charge',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
            ),
          ),
        if (surge) const SizedBox(height: 6),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Uniminute in',
                    style: TextStyle(
                      color: theme.headerText,
                      fontWeight: FontWeight.w700,
                      fontSize: 15,
                    ),
                  ),
                  Row(
                    children: [
                      Flexible(
                        child: FittedBox(
                          fit: BoxFit.scaleDown,
                          child: Text(
                            '12 minutes',
                            style: TextStyle(
                              color: theme.headerText,
                              fontWeight: FontWeight.w900,
                              fontSize: 28,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      if (surge)
                        FadeTransition(
                          opacity: pulse,
                          child: GestureDetector(
                            onTap: onSurgeToggle,
                            child: Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                                vertical: 3,
                              ),
                              decoration: BoxDecoration(
                                color: Colors.white.withValues(alpha: 0.7),
                                borderRadius: BorderRadius.circular(20),
                              ),
                              child: const Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  Icon(Icons.trending_up, size: 14),
                                  SizedBox(width: 4),
                                  Text(
                                    'Surge applicable',
                                    style: TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                    ],
                  ),
                  Row(
                    children: [
                      Flexible(
                        child: Text(
                          'HOME - LPU, Phagwara',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            color: theme.headerText,
                            fontWeight: FontWeight.w700,
                            fontSize: 14,
                          ),
                        ),
                      ),
                      Icon(
                        Icons.keyboard_arrow_down,
                        color: theme.headerText,
                        size: 20,
                      ),
                    ],
                  ),
                ],
              ),
            ),
            _CartBadge(theme: theme),
            const SizedBox(width: 10),
            CircleAvatar(
              backgroundColor: Colors.white,
              child: Icon(Icons.person, color: theme.accent),
            ),
          ],
        ),
      ],
    );
  }
}

class _CartBadge extends StatelessWidget {
  const _CartBadge({required this.theme});

  final SeasonalTheme theme;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        CircleAvatar(
          backgroundColor: Colors.white,
          child: Icon(Icons.shopping_bag, color: theme.accent),
        ),
        Positioned(
          bottom: -4,
          left: -2,
          right: -2,
          child: Container(
            alignment: Alignment.center,
            padding: const EdgeInsets.symmetric(vertical: 1),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: Colors.black12),
            ),
            child: const Text(
              '₹0',
              style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800),
            ),
          ),
        ),
      ],
    );
  }
}

class _SeasonTabs extends StatelessWidget {
  const _SeasonTabs({
    required this.season,
    required this.theme,
    required this.onSelect,
  });

  final Season season;
  final SeasonalTheme theme;
  final ValueChanged<Season> onSelect;

  @override
  Widget build(BuildContext context) {
    final tabs = [
      (Season.all, 'All', Icons.cake_outlined),
      (Season.christmas, 'Christmas', Icons.park_outlined),
      (Season.winter, 'Winter', Icons.ac_unit),
    ];
    // Horizontally scrollable: 5 tabs do not fit a 390 px phone in
    // one row (that was a real overflow, caught by the tests).
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          for (final (value, label, icon) in tabs) ...[
            _Tab(
              label: label,
              icon: icon,
              selected: season == value,
              theme: theme,
              onTap: () => onSelect(value),
            ),
            const SizedBox(width: 28),
          ],
          _Tab(
            label: 'Electronics',
            icon: Icons.headphones_outlined,
            selected: false,
            theme: theme,
            onTap: () {},
          ),
          const SizedBox(width: 28),
          _Tab(
            label: 'Beauty',
            icon: Icons.brush_outlined,
            selected: false,
            theme: theme,
            onTap: () {},
          ),
        ],
      ),
    );
  }
}

/// Press feedback, 12-principles `physics-active-state`: scale
/// 0.97 while pressed (160 ms, ease-out). Used by tabs + bottom nav.
class _TapScale extends StatefulWidget {
  const _TapScale({required this.child, required this.onTap});
  final Widget child;
  final VoidCallback onTap;
  @override
  State<_TapScale> createState() => _TapScaleState();
}

class _TapScaleState extends State<_TapScale> {
  var _pressed = false;
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: widget.onTap,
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

class _Tab extends StatelessWidget {
  const _Tab({
    required this.label,
    required this.icon,
    required this.selected,
    required this.theme,
    required this.onTap,
  });

  final String label;
  final IconData icon;
  final bool selected;
  final SeasonalTheme theme;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final color = selected ? theme.accent : theme.headerText.withValues(alpha: 0.7);
    return _TapScale(
      onTap: onTap,
      child: Column(
        children: [
          AnimatedScale(
            scale: selected ? 1.15 : 1,
            duration: const Duration(milliseconds: 200),
            child: Icon(icon, color: selected ? theme.accent : theme.headerText),
          ),
          const SizedBox(height: 2),
          Text(
            label,
            style: TextStyle(
              color: color,
              fontWeight: selected ? FontWeight.w800 : FontWeight.w600,
              fontSize: 12,
            ),
          ),
          const SizedBox(height: 4),
          AnimatedContainer(
            duration: const Duration(milliseconds: 250),
            height: 3,
            width: selected ? 36 : 0,
            decoration: BoxDecoration(
              color: theme.headerText,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
        ],
      ),
    );
  }
}

class _CouponStrip extends StatelessWidget {
  const _CouponStrip({required this.theme});

  final SeasonalTheme theme;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 34,
      child: ListView(
        scrollDirection: Axis.horizontal,
        children: const [
          _Coupon(text: '₹250 OFF on orders worth ₹1999*'),
          SizedBox(width: 8),
          _Coupon(text: '₹550 OFF on orders worth ₹3999*'),
        ],
      ),
    );
  }
}

class _Coupon extends StatelessWidget {
  const _Coupon({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12),
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        children: [
          const Icon(Icons.local_offer, size: 16, color: Color(0xFF2E7D9A)),
          const SizedBox(width: 6),
          Text(text, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 12)),
          const Icon(Icons.chevron_right, size: 16),
        ],
      ),
    );
  }
}

class _OfferStrip extends StatelessWidget {
  const _OfferStrip({required this.theme, required this.isDark});

  final SeasonalTheme theme;
  final bool isDark;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: const Color(0xFF7FB8D4),
        borderRadius: BorderRadius.circular(10),
      ),
      child: const Row(
        children: [
          Expanded(
            child: Text(
              'Minimum 5% OFF on Uniminute with LPU Student Card',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
                fontSize: 12,
              ),
            ),
          ),
          Icon(Icons.chevron_right, color: Colors.white, size: 18),
        ],
      ),
    );
  }
}

class _BottomNav extends StatelessWidget {
  const _BottomNav({
    required this.index,
    required this.theme,
    required this.onSelect,
  });

  final int index;
  final SeasonalTheme theme;
  final ValueChanged<int> onSelect;

  @override
  Widget build(BuildContext context) {
    const labels = ['Home', 'Order Again', 'Categories', 'Cart'];
    const icons = [
      Icons.home,
      Icons.shopping_bag_outlined,
      Icons.grid_view,
      Icons.print_outlined,
    ];
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 12),
      child: Row(
        children: [
          for (var i = 0; i < labels.length; i++)
            Expanded(
              child: _TapScale(
                onTap: () => onSelect(i),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    AnimatedScale(
                      scale: index == i ? 1.15 : 1,
                      duration: const Duration(milliseconds: 200),
                      child: Icon(
                        icons[i],
                        color: index == i
                            ? const Color(0xFF143E32)
                            : Colors.black54,
                      ),
                    ),
                    Text(
                      labels[i],
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: index == i ? FontWeight.w800 : FontWeight.w500,
                        color: index == i
                            ? const Color(0xFF143E32)
                            : Colors.black54,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          _TapScale(
            onTap: () {},
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: const Color(0xFF143E32),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Text(
                'Stores',
                style: TextStyle(
                  color: Color(0xFFC6EE63),
                  fontWeight: FontWeight.w800,
                  fontSize: 13,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
