import 'dart:async';
import 'package:flutter/material.dart';
import '../catalog.dart';

/// The tall "TRAVEL DEALS" card on the left of the video's All tab.
/// Every ~2.6 s it swaps to the next deal — product, price and
/// strikethrough MRP crossfade together (in the video the card is
/// caught mid-fade at 0:00, price half-transparent). The discount
/// badge pops in with a scale animation.
///
/// Lag-free: one [Timer], one [AnimatedSwitcher] (300 ms), the image
/// is a 44 KB local JPG — no network, no video.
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
            child: AnimatedSwitcher(
              duration: const Duration(milliseconds: 300),
              transitionBuilder: (child, animation) =>
                  FadeTransition(opacity: animation, child: child),
              child: _DealBody(key: ValueKey(deal.name), deal: deal),
            ),
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List.generate(widget.deals.length, (i) {
              return AnimatedContainer(
                duration: const Duration(milliseconds: 300),
                margin: const EdgeInsets.symmetric(horizontal: 2),
                width: i == _index % widget.deals.length ? 14 : 6,
                height: 6,
                decoration: BoxDecoration(
                  color: i == _index % widget.deals.length
                      ? const Color(0xFF143E32)
                      : Colors.black26,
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
  const _DealBody({super.key, required this.deal});

  final Product deal;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Discount badge pops (scale) on every rotation.
        TweenAnimationBuilder<double>(
          tween: Tween(begin: 0.7, end: 1),
          duration: const Duration(milliseconds: 300),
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
        const SizedBox(height: 6),
        Text(
          '₹${deal.mrp}',
          style: const TextStyle(
            decoration: TextDecoration.lineThrough,
            color: Colors.black45,
            fontSize: 13,
          ),
        ),
        Text(
          '₹${deal.price}',
          style: const TextStyle(
            fontWeight: FontWeight.w900,
            fontSize: 22,
            color: Color(0xFF143E32),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          deal.name,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13),
        ),
        const SizedBox(height: 8),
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
                    child: Icon(deal.icon, size: 56, color: const Color(0xFF143E32)),
                  ),
          ),
        ),
      ],
    );
  }
}
