import 'package:flutter/material.dart';
import 'season.dart';

/// Mock catalogue. All data is local — no network, no video, no heavy
/// assets. The only photos are 4 local JPGs totalling ~123 KB
/// (assets/images/*.jpg, 640 px wide). Everything else is a Material
/// icon on a coloured tile, which is why the home screen stays light.
///
/// Prices / names for the rotating deals and rails are taken from the
/// Blinkit video the user sent (Travel Deals, plum cakes, hot cocoa),
/// re-skinned for Uniminute: delivery in 12 minutes, LPU campus.

class Product {
  const Product({
    required this.name,
    required this.price,
    required this.mrp,
    this.image,
    this.icon = Icons.shopping_bag_outlined,
    this.badge,
    this.tileColor = const Color(0xFFF7F6F0),
  });

  final String name;
  final int price;
  final int mrp;
  final String? image; // local asset path, null = icon tile
  final IconData icon;
  final String? badge;
  final Color tileColor;

  int get discountPercent => ((mrp - price) * 100 / mrp).round();
}

class CategoryTile {
  const CategoryTile({
    required this.title,
    required this.icon,
    this.image,
    this.discountLabel,
    this.tileColor = const Color(0xFFFFFDF8),
  });

  final String title;
  final IconData icon;
  final String? image;
  final String? discountLabel;
  final Color tileColor;
}

class SeasonCatalog {
  const SeasonCatalog({
    required this.deals,
    required this.categories,
    required this.railTitle,
    required this.railProducts,
    required this.frequentlyBought,
  });

  final List<Product> deals;
  final List<CategoryTile> categories;
  final String railTitle;
  final List<Product> railProducts;
  final List<Product> frequentlyBought;

  static const all = SeasonCatalog(
    deals: [
      Product(
        name: 'Power Bank',
        price: 1299,
        mrp: 2999,
        icon: Icons.battery_charging_full,
      ),
      Product(
        name: 'Luggage Weighing Scale',
        price: 296,
        mrp: 499,
        icon: Icons.luggage,
      ),
      Product(
        name: 'Laptop Backpack',
        price: 999,
        mrp: 2100,
        image: 'assets/images/backpack.jpg',
      ),
      Product(
        name: 'Disinfectant Wipes',
        price: 136,
        mrp: 149,
        icon: Icons.sanitizer,
      ),
    ],
    categories: [
      CategoryTile(
        title: 'Luggage & Accessories',
        icon: Icons.luggage,
        discountLabel: 'Minimum 30% OFF',
      ),
      CategoryTile(
        title: 'Fashion Basics & Utilities',
        icon: Icons.checkroom,
        discountLabel: 'Up to 60% OFF',
      ),
      CategoryTile(
        title: 'Backpacks & Rucksacks',
        icon: Icons.backpack,
        discountLabel: 'Up to 70% OFF',
      ),
      CategoryTile(
        title: 'Munchies & Essentials',
        icon: Icons.fastfood_outlined,
        discountLabel: 'Up to 70% OFF',
      ),
    ],
    railTitle: 'Frequently bought',
    railProducts: [
      Product(name: 'Masala Cup Noodles', price: 49, mrp: 60, icon: Icons.ramen_dining),
      Product(name: 'Potato Chips', price: 35, mrp: 45, icon: Icons.lunch_dining),
      Product(name: 'Toned Milk 1L', price: 56, mrp: 62, icon: Icons.local_drink),
      Product(name: 'Choco Bar', price: 25, mrp: 30, icon: Icons.icecream),
    ],
    frequentlyBought: [],
  );

  static const christmas = SeasonCatalog(
    deals: [
      Product(
        name: 'Traditional Plum Cake',
        price: 349,
        mrp: 499,
        image: 'assets/images/plum_cake.jpg',
        badge: 'Limited edition',
      ),
      Product(
        name: 'Festive Plum Cake',
        price: 299,
        mrp: 399,
        icon: Icons.cake,
        badge: 'Top Rated',
      ),
      Product(
        name: 'Rich Plum Cake',
        price: 279,
        mrp: 349,
        icon: Icons.cake_outlined,
      ),
    ],
    categories: [
      CategoryTile(title: 'Secret Santa Gifts', icon: Icons.card_giftcard),
      CategoryTile(title: 'Trees & Santa Caps', icon: Icons.park),
      CategoryTile(title: 'Ornaments & Wreaths', icon: Icons.emoji_nature),
      CategoryTile(title: 'Kids, Toys & Games', icon: Icons.toys),
      CategoryTile(title: 'Plum Cakes & Chocolates', icon: Icons.cake),
      CategoryTile(title: 'Christmas Party', icon: Icons.celebration),
    ],
    railTitle: 'Traditional holiday plum cakes',
    railProducts: [
      Product(
        name: 'Christmas Plum Cake',
        price: 349,
        mrp: 499,
        image: 'assets/images/plum_cake.jpg',
        badge: 'Limited edition',
      ),
      Product(
        name: 'Festive Plum Cake',
        price: 299,
        mrp: 399,
        icon: Icons.cake,
        badge: 'Top Rated',
      ),
      Product(
        name: 'Rich Plum Cake',
        price: 279,
        mrp: 349,
        icon: Icons.cake_outlined,
      ),
    ],
    frequentlyBought: [],
  );

  static const winter = SeasonCatalog(
    deals: [
      Product(
        name: 'Winter Puffer Jacket',
        price: 1499,
        mrp: 2999,
        image: 'assets/images/winter_jacket.jpg',
      ),
      Product(
        name: 'Body Moisturiser',
        price: 199,
        mrp: 299,
        icon: Icons.spa,
      ),
      Product(
        name: 'Hot Cocoa Mix',
        price: 149,
        mrp: 199,
        image: 'assets/images/hot_cocoa.jpg',
      ),
    ],
    categories: [
      CategoryTile(
        title: 'Winter Wear',
        icon: Icons.ac_unit,
        image: 'assets/images/winter_jacket.jpg',
      ),
      CategoryTile(title: 'Body Care', icon: Icons.spa),
      CategoryTile(title: 'Lip & Eye Care', icon: Icons.face),
      CategoryTile(title: 'Cough & Cold', icon: Icons.medical_services_outlined),
      CategoryTile(title: 'Heaters & Geysers', icon: Icons.heat_pump),
      CategoryTile(title: 'Chikki & Gajak', icon: Icons.cookie),
    ],
    railTitle: 'Hot coffee and cocoa',
    railProducts: [
      Product(
        name: 'Hot Cocoa with Marshmallows',
        price: 149,
        mrp: 199,
        image: 'assets/images/hot_cocoa.jpg',
        badge: 'Imported',
      ),
      Product(
        name: 'Mini Marshmallows',
        price: 99,
        mrp: 129,
        icon: Icons.cloud,
      ),
      Product(
        name: 'Drinking Chocolate',
        price: 179,
        mrp: 249,
        icon: Icons.coffee,
      ),
      Product(
        name: 'Filter Coffee Powder',
        price: 129,
        mrp: 159,
        icon: Icons.coffee_maker_outlined,
      ),
    ],
    frequentlyBought: [],
  );

  static SeasonCatalog of(Season season) {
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
