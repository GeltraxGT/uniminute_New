import 'package:flutter/material.dart';
import 'screens/home_screen.dart';

void main() {
  runApp(const UniminuteApp());
}

class UniminuteApp extends StatelessWidget {
  const UniminuteApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Uniminute',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF143E32)),
        useMaterial3: true,
      ),
      home: const HomeScreen(),
    );
  }
}
