import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import '../catalog.dart';

/// A horizontal product rail — "Frequently bought", "Traditional
/// holiday plum cakes", "Hot coffee and cocoa" in the video.
///
/// Each card: badge pill (Limited edition / Top Rated / Imported),
/// product photo or icon tile, name, price + strikethrough MRP, and
/// a heart that *pops* (scale 1 → 1.35 → 1) when tapped. The rail
/// itself is a [ListView.builder] with a fixed cache extent, so only
/// visible cards are built — this is the main lag-free rule for rails.
class ProductRail extends StatelessWidget {
  const ProductRail({
    super.key,
    required this.title,
    required this.products,
    required this.accent,
  });

  final String title;
  final List<Product> products;
  final Color accent;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Text(
            title,
            style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 19),
          ),
        ),
        const SizedBox(height: 10),
        SizedBox(
          height: 196,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 12),
            scrollCacheExtent: const ScrollCacheExtent.pixels(400),
            itemCount: products.length,
            itemBuilder: (context, index) {
              return _ProductCard(product: products[index], accent: accent);
            },
          ),
        ),
      ],
    );
  }
}

class _ProductCard extends StatefulWidget {
  const _ProductCard({required this.product, required this.accent});

  final Product product;
  final Color accent;

  @override
  State<_ProductCard> createState() => _ProductCardState();
}

class _ProductCardState extends State<_ProductCard>
    with SingleTickerProviderStateMixin {
  bool _saved = false;
  late final AnimationController _pop;

  @override
  void initState() {
    super.initState();
    _pop = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 220),
    );
  }

  @override
  void dispose() {
    _pop.dispose();
    super.dispose();
  }

  void _toggleSaved() {
    setState(() => _saved = !_saved);
    _pop.forward(from: 0);
  }

  @override
  Widget build(BuildContext context) {
    final product = widget.product;
    return Container(
      width: 148,
      margin: const EdgeInsets.symmetric(horizontal: 4),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: Colors.black12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                height: 96,
                width: double.infinity,
                child: product.image != null
                    ? Image.asset(
                        product.image!,
                        fit: BoxFit.cover,
                        cacheWidth: 320,
                      )
                    : Container(
                        color: product.tileColor,
                        alignment: Alignment.center,
                        child: Icon(product.icon, size: 44, color: widget.accent),
                      ),
              ),
              Padding(
                padding: const EdgeInsets.all(8),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      product.name,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontWeight: FontWeight.w600,
                        fontSize: 12,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        Text(
                          '₹${product.price}',
                          style: const TextStyle(
                            fontWeight: FontWeight.w800,
                            fontSize: 14,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(
                          '₹${product.mrp}',
                          style: const TextStyle(
                            decoration: TextDecoration.lineThrough,
                            color: Colors.black45,
                            fontSize: 11,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          if (product.badge != null)
            Positioned(
              top: 8,
              left: 8,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: product.badge == 'Top Rated'
                      ? const Color(0xFFFFE9A8)
                      : const Color(0xFFE9D5FF),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  product.badge!,
                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w700),
                ),
              ),
            ),
          Positioned(
            top: 6,
            right: 6,
            child: GestureDetector(
              onTap: _toggleSaved,
              child: ScaleTransition(
                scale: Tween<double>(begin: 1, end: 1.35).animate(
                  CurvedAnimation(parent: _pop, curve: Curves.easeOut),
                ),
                child: Container(
                  padding: const EdgeInsets.all(5),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(
                    _saved ? Icons.favorite : Icons.favorite_border,
                    size: 18,
                    color: _saved ? Colors.red : Colors.black54,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
