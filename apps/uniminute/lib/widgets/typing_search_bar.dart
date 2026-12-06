import 'dart:async';
import 'package:flutter/material.dart';

/// The search bar from the video: the placeholder is *typed* out,
/// character by character, holds, then fades to the next hint.
///
/// In the video the hints cycle roughly every 1–1.5 s ("houseparty" →
/// "magazine" → "christmas tree" → "soup" → "moisturiser" →
/// "stationery"). The text is visibly mid-word in several frames
/// ("christm", "houseparty" cut off) — that is the typing, not a bug.
///
/// Lag-free: one short [Timer], no animation controller, the widget
/// rebuilds only its own [Text] — the rest of the home screen is
/// untouched while it types.
class TypingSearchBar extends StatefulWidget {
  const TypingSearchBar({super.key, required this.hints, required this.onTap});

  final List<String> hints;
  final VoidCallback onTap;

  @override
  State<TypingSearchBar> createState() => _TypingSearchBarState();
}

class _TypingSearchBarState extends State<TypingSearchBar> {
  Timer? _timer;
  int _hintIndex = 0;
  int _charCount = 0;
  bool _deleting = false;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(milliseconds: 55), (_) {
      if (!mounted) return;
      final hint = widget.hints[_hintIndex % widget.hints.length];
      setState(() {
        if (!_deleting) {
          _charCount++;
          if (_charCount >= hint.length) {
            _deleting = true;
            // Hold the full word for a beat before wiping it.
            _charCount = hint.length + 14;
          }
        } else {
          _charCount -= 2;
          if (_charCount <= 0) {
            _charCount = 0;
            _deleting = false;
            _hintIndex++;
          }
        }
      });
    });
  }

  @override
  void didUpdateWidget(TypingSearchBar oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.hints != widget.hints) {
      // Season changed: restart typing with the new season's hints.
      _hintIndex = 0;
      _charCount = 0;
      _deleting = false;
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final hint = widget.hints[_hintIndex % widget.hints.length];
    final shown = hint.substring(
      0,
      _charCount.clamp(0, hint.length),
    );
    return GestureDetector(
      onTap: widget.onTap,
      child: Container(
        height: 48,
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          boxShadow: const [
            BoxShadow(color: Colors.black12, blurRadius: 6, offset: Offset(0, 2)),
          ],
        ),
        child: Row(
          children: [
            const Icon(Icons.search, color: Colors.black87),
            const SizedBox(width: 10),
            Expanded(
              child: Text.rich(
                TextSpan(
                  children: [
                    const TextSpan(
                      text: 'Search ',
                      style: TextStyle(color: Colors.black54, fontSize: 16),
                    ),
                    TextSpan(
                      text: '"$shown',
                      style: const TextStyle(color: Colors.black87, fontSize: 16),
                    ),
                    // Blinking caret while typing.
                    const TextSpan(
                      text: '|',
                      style: TextStyle(color: Colors.black38, fontSize: 16),
                    ),
                  ],
                ),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
            const Icon(Icons.mic, color: Colors.black87),
          ],
        ),
      ),
    );
  }
}
