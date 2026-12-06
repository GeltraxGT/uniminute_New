import 'package:flutter/material.dart';

/// A season / festival theme. The whole homepage morphs when this changes:
/// background, header, banner, tiles and rails all lerp to the new palette
/// over 600 ms (see [HomeScreen]). No page reload, no video — just colour
/// and widget crossfades, so the switch stays at 60 fps.
///
/// Mirrors the Blinkit video: All = light sky, Christmas = dark green +
/// gold + red, Winter = icy blue + snow. Dates are the default only —
/// the user can always tap a tab to override.
enum Season { all, christmas, winter }

Season seasonForDate(DateTime date) {
  if (date.month == 12) return Season.christmas;
  if (date.month == 1 || date.month == 2) return Season.winter;
  return Season.all;
}

class SeasonalTheme {
  const SeasonalTheme({
    required this.background,
    required this.headerText,
    required this.mutedText,
    required this.accent,
    required this.tileBackground,
    required this.bannerBackground,
    required this.bannerText,
    required this.railBackground,
    required this.searchHints,
    required this.bannerTitle,
    required this.bannerSubtitle,
    required this.bannerPoweredBy,
  });

  final Color background;
  final Color headerText;
  final Color mutedText;
  final Color accent;
  final Color tileBackground;
  final Color bannerBackground;
  final Color bannerText;
  final Color railBackground;
  final List<String> searchHints;
  final String bannerTitle;
  final String bannerSubtitle;
  final String bannerPoweredBy;

  static const all = SeasonalTheme(
    background: Color(0xFFCFE9F7),
    headerText: Color(0xFF17221D),
    mutedText: Color(0xFF5B6B62),
    accent: Color(0xFF143E32),
    tileBackground: Color(0xFFFFFDF8),
    bannerBackground: Color(0xFFBFE0F2),
    bannerText: Color(0xFF143E32),
    railBackground: Colors.white,
    searchHints: [
      'house party',
      'magazine',
      'stationery',
      'birthday gift',
      'power bank',
      'lunch box',
    ],
    bannerTitle: 'TRAVEL SALE',
    bannerSubtitle: 'Up to 70% off luggage, backpacks & munchies',
    bannerPoweredBy: 'POWERED BY safari',
  );

  static const christmas = SeasonalTheme(
    background: Color(0xFF0B3D2E),
    headerText: Colors.white,
    mutedText: Color(0xFFC9D8CE),
    accent: Color(0xFFC6A15B),
    tileBackground: Color(0xFF9B1B1B),
    bannerBackground: Color(0xFF0B3D2E),
    bannerText: Color(0xFFE8C66A),
    railBackground: Colors.white,
    searchHints: [
      'christmas tree',
      'plum cake',
      'secret santa gift',
      'santa cap',
      'christmas party',
    ],
    bannerTitle: 'CHRISTMAS',
    bannerSubtitle: '\u2019TIS THE TIME FOR A JOLLY',
    bannerPoweredBy: '',
  );

  static const winter = SeasonalTheme(
    background: Color(0xFFBFE3F2),
    headerText: Color(0xFF17221D),
    mutedText: Color(0xFF4A6572),
    accent: Color(0xFF143E32),
    tileBackground: Color(0xFFDFF2FA),
    // Darker sky blue (was #A8D8EE): the white "WINTERS" title and
    // the snowflakes were unreadable on the pale blue in the user's
    // screenshot — flakes landed on the white letters ("W1NTERS").
    bannerBackground: Color(0xFF6FB0D8),
    bannerText: Colors.white,
    railBackground: Colors.white,
    searchHints: ['soup', 'moisturiser', 'hot cocoa', 'winter wear', 'gajak'],
    bannerTitle: 'WINTERS',
    bannerSubtitle: 'GET READY FOR',
    bannerPoweredBy: 'POWERED BY DOT & KEY  ·  Vaseline  ·  Minimal',
  );

  static SeasonalTheme of(Season season) {
    switch (season) {
      case Season.all:
        return all;
      case Season.christmas:
        return christmas;
      case Season.winter:
        return winter;
    }
  }
}
