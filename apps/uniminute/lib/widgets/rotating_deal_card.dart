import 'dart:async';
import 'package:flutter/material.dart';
import '../catalog.dart';

/// The tall "TRAVEL DEALS" card on the left of the video's All tab.
/// Every ~2.6 s it swaps to the next deal.
///
/// BUG FIX (2026-12-06, from the user's simulator screenshots):
/// the old version used [AnimatedSwitcher] with a fade. During the
/// 300 ms crossfade BOTH deals were in the tree at once — old price
/// over new price ("₹2100" over "₹999" read as "₹2400"), old name
/// over new name ("Disinfectant Wipes" over "Laptop Backpack"),
/// old icon over new photo. In a still screenshot that looked like
/// a broken layout, not an animation.
///
/// Fix, per the 12-principles skill (`easing-entrance-ease-out`,
/// `timing-under-300ms`): the old deal is removed immediately and
/// the new one enters alone — fade + 12 px slide-up, ease-out,
/// 300 ms. One child in the tree at any moment, so nothing can
/// ever overlap. The discount badge still pops (scale 0.7 → 1).
class RotatingDealCard extends StatefulWidget {
  const RotatingDealCard({super.key, required this.deals});

  final List<Product> deals;

  @override
  State<RotatingDealCard> createState() => _RotatingDealCardState();
}

class _RotatingDealCardState extends State<RotatingDealCard> {
  Timer? _timer;
  int _index = 0;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(milliseconds: 2600), (_) {
      if (!mounted) return;
      setState(() => _index = (_index + 1) % widget.deals.length);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final deal = widget.deals[_index % widget.deals.length];
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFDF8),
        borderRadius: BorderRadius.circular(16),
      ),
      padding: const EdgeInsets.all(12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'TRAVEL\nDEALS',
            style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15, height: 1.1),
          ),
          const SizedBox(height: 8),
          Expanded(
            // Single child only: keyed entrance, no crossfade stack.
            child: TweenAnimationBuilder<double>(
              key: ValueKey(deal.name),
              tween: Tween(begin: 0, end: 1),
              duration: const Duration(milliseconds: 300),
              curve: Curves.easeOut,
              builder: (context, value, child) => Opacity(
                opacity: value,
                child: Transform.translate(
                  offset: Offset(0, 12 * (1 - value)),
                  child: child,
                ),
              ),
              child: _DealBody(deal: deal),
            ),
          ),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List.generate(widget.deals.length, (i) {
              final selected = i == _index % widget.deals.length;
              return AnimatedContainer(
                duration: const Duration(milliseconds: 300),
                margin: const EdgeInsets.symmetric(horizontal: 2),
                width: selected ? 14 : 6,
                height: 6,
                decoration: BoxDecoration(
                  color: selected ? const Color(0xFF143E32) : Colors.black26,
                  borderRadius: BorderRadius.circular(3),
                ),
              );
            }),
          ),
        ],
      ),
    );
  }
}

class _DealBody extends StatelessWidget {
  const _DealBody({required this.deal});

  final Product deal;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        TweenAnimationBuilder<double>(
          tween: Tween(begin: 0.7, end: 1),
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
          builder: (context, scale, child) =>
              Transform.scale(scale: scale, child: child),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
            decoration: BoxDecoration(
              color: const Color(0xFFC6EE63),
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(
              '${deal.discountPercent}% OFF',
              style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 11),
            ),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          '₹${deal.mrp}',
          style: const TextStyle(
            decoration: TextDecoration.lineThrough,
            color: Colors.black45,
            fontSize: 12,
          ),
        ),
        Text(
          '₹${deal.price}',
          style: const TextStyle(
            fontWeight: FontWeight.w900,
            fontSize: 20,
            color: Color(0xFF143E32),
          ),
        ),
        const SizedBox(height: 2),
        // Fixed 2-line height so the image below never jumps when
        // a short name follows a long one.
        SizedBox(
          height: 32,
          child: Text(
            deal.name,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 12),
          ),
        ),
        const SizedBox(height: 6),
        Expanded(
          child: ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: deal.image != null
                ? Image.asset(
                    deal.image!,
                    fit: BoxFit.cover,
                    width: double.infinity,
                    cacheWidth: 320,
                  )
                : Container(
                    color: const Color(0xFFF7F6F0),
                    alignment: Alignment.center,
                    child: Icon(deal.icon, size: 48, color: const Color(0xFF143E32)),
                  ),
          ),
        ),
      ],
    );
  }
}
