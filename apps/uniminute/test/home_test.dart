import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:uniminute/main.dart';
import 'package:uniminute/season.dart';
import 'package:uniminute/catalog.dart';
import 'package:uniminute/widgets/character_animation.dart';

void main() {
  group('season', () {
    test('December is Christmas, Jan/Feb is Winter, else All', () {
      expect(seasonForDate(DateTime(2026, 12, 6)), Season.christmas);
      expect(seasonForDate(DateTime(2026, 1, 15)), Season.winter);
      expect(seasonForDate(DateTime(2026, 2, 10)), Season.winter);
      expect(seasonForDate(DateTime(2026, 6, 1)), Season.all);
    });

    test('every season has search hints, a banner and categories', () {
      for (final season in Season.values) {
        final theme = SeasonalTheme.of(season);
        final catalog = SeasonCatalog.of(season);
        expect(theme.searchHints, isNotEmpty);
        expect(theme.bannerTitle, isNotEmpty);
        expect(catalog.categories.length, greaterThanOrEqualTo(4));
        expect(catalog.railProducts, isNotEmpty);
        expect(catalog.deals, isNotEmpty);
      }
    });

    test('deal discounts are sane', () {
      for (final season in Season.values) {
        for (final deal in SeasonCatalog.of(season).deals) {
          expect(deal.price, lessThan(deal.mrp));
          expect(deal.discountPercent, greaterThan(0));
        }
      }
    });
  });

  testWidgets('home renders: delivery header, search, tabs, banner, rail',
      (tester) async {
    await tester.pumpWidget(const UniminuteApp());
    await tester.pump();

    expect(find.text('Uniminute in'), findsOneWidget);
    expect(find.text('12 minutes'), findsOneWidget);
    expect(find.text('HOME - LPU, Phagwara'), findsOneWidget);
    expect(find.byIcon(Icons.search), findsOneWidget);
    expect(find.text('All'), findsOneWidget);
    expect(find.text('Christmas'), findsOneWidget);
    expect(find.text('Winter'), findsOneWidget);
    // December (test runs in Dec 2026 in this workspace) defaults to
    // Christmas, but either banner must be present.
    expect(
      find.text('CHRISTMAS').evaluate().isNotEmpty ||
          find.text('TRAVEL SALE').evaluate().isNotEmpty ||
          find.text('WINTERS').evaluate().isNotEmpty,
      isTrue,
    );
    expect(find.text('Home'), findsOneWidget);
  });

  testWidgets('tapping Winter morphs the page to the winter rail',
      (tester) async {
    await tester.pumpWidget(const UniminuteApp());
    await tester.pump();
    // Tall viewport so the rail below the fold is actually built.
    tester.view.physicalSize = const Size(390, 1800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await tester.tap(find.text('Winter'));
    // pumpAndSettle never settles: the surge pulse + snow controllers
    // repeat forever by design. Pump past the 600 ms theme morph instead.
    await tester.pump(const Duration(milliseconds: 800));
    await tester.pump(const Duration(milliseconds: 800));
    expect(find.text('Hot coffee and cocoa'), findsOneWidget);
    expect(find.text('WINTERS'), findsOneWidget);
  });

  testWidgets('tapping Christmas shows plum cakes', (tester) async {
    await tester.pumpWidget(const UniminuteApp());
    await tester.pump();
    tester.view.physicalSize = const Size(390, 1800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await tester.tap(find.text('Christmas'));
    await tester.pump(const Duration(milliseconds: 800));
    await tester.pump(const Duration(milliseconds: 800));
    expect(find.text('Traditional holiday plum cakes'), findsOneWidget);
  });

  group('layout fixes — user screenshots, 2026-12-06', () {
    Future<void> pumpHome(WidgetTester tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(const UniminuteApp());
      await tester.pump();
    }

    testWidgets('390 px: no overflow in any season', (tester) async {
      await pumpHome(tester);
      // Flutter reports overflow as a FlutterError during pump,
      // which fails the test — so reaching here IS the assertion.
      for (final tab in ['All', 'Christmas', 'Winter']) {
        await tester.tap(find.text(tab));
        await tester.pump(const Duration(milliseconds: 800));
        await tester.pump(const Duration(milliseconds: 800));
      }
    });

    testWidgets('deal card shows exactly one deal, never a ghost pair',
        (tester) async {
      await pumpHome(tester);
      await tester.tap(find.text('All'));
      await tester.pump(const Duration(milliseconds: 800));
      await tester.pump(const Duration(milliseconds: 800));
      // Advance past one rotation, mid-entrance: only one name
      // may ever be in the tree (the old AnimatedSwitcher stacked
      // two, so "Laptop Backpack" and "Disinfectant Wipes" were
      // both visible at once).
      await tester.pump(const Duration(milliseconds: 2600));
      await tester.pump(const Duration(milliseconds: 150));
      const names = [
        'Power Bank',
        'Luggage Weighing Scale',
        'Laptop Backpack',
        'Disinfectant Wipes',
      ];
      final shown = names
          .where((n) => find.text(n).evaluate().isNotEmpty)
          .length;
      expect(shown, 1);
    });

    testWidgets('All banner subtitle appears exactly once', (tester) async {
      await pumpHome(tester);
      await tester.tap(find.text('All'));
      await tester.pump(const Duration(milliseconds: 800));
      expect(
        find.text('Up to 70% off luggage, backpacks & munchies'),
        findsOneWidget,
      );
    });

    testWidgets('each season shows its character', (tester) async {
      await pumpHome(tester);
      await tester.tap(find.text('All'));
      await tester.pump(const Duration(milliseconds: 800));
      // All shows the real p5.brush GIF, not the Flutter painter.
      expect(find.byKey(const Key('travel-girl-gif')), findsOneWidget);
      await tester.tap(find.text('Winter'));
      await tester.pump(const Duration(milliseconds: 800));
      expect(find.byType(SnowmanCharacter), findsOneWidget);
      await tester.tap(find.text('Christmas'));
      await tester.pump(const Duration(milliseconds: 800));
      expect(find.byType(GiftBoxCharacter), findsOneWidget);
    });
  });
}
