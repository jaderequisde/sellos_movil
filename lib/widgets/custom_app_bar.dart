import 'package:flutter/material.dart';

class CustomAppBar extends StatelessWidget implements PreferredSizeWidget {
  final String title;
  final String subtitle;
  final bool showBackButton;
  final VoidCallback? onBackPressed;

  const CustomAppBar({
    super.key,
    required this.title,
    required this.subtitle,
    this.showBackButton = false,
    this.onBackPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color.fromRGBO(6, 18, 40, 0.97),
        border: Border(
          bottom: BorderSide(
            color: Color.fromRGBO(255, 255, 255, 0.08),
            width: 1,
          ),
        ),
      ),
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 50),
            child: Row(
              children: [
                if (showBackButton)
                  Padding(
                    padding: const EdgeInsets.only(right: 12),
                    child: IconButton(
                      icon: const Icon(Icons.arrow_back, color: Colors.white),
                      onPressed: onBackPressed != null
                          ? onBackPressed!
                          : () {
                              Navigator.pop(context);
                            },
                    ),
                  ),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.center,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      AutoSizeText(
                        title,
                        style: const TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w600,
                          fontSize: 17,
                          letterSpacing: -0.2,
                        ),
                        maxLines: 1,
                        minFontSize: 12,
                        overflow: TextOverflow.ellipsis,
                      ),
                      const SizedBox(height: 2),
                      AutoSizeText(
                        subtitle,
                        style: const TextStyle(
                          color: Color.fromRGBO(180, 205, 240, 0.45),
                          fontSize: 10,
                          fontWeight: FontWeight.w500,
                          letterSpacing: 2,
                        ),
                        maxLines: 1,
                        minFontSize: 7,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  @override
  Size get preferredSize => const Size.fromHeight(70);
}

class AutoSizeText extends StatelessWidget {
  final String data;
  final TextStyle style;
  final int maxLines;
  final double minFontSize;
  final TextOverflow overflow;

  const AutoSizeText(
    this.data, {
    super.key,
    required this.style,
    this.maxLines = 1,
    this.minFontSize = 12,
    this.overflow = TextOverflow.ellipsis,
  });

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        double fontSize = style.fontSize ?? 14;
        double? letterSpacing = style.letterSpacing;

        while (fontSize > minFontSize) {
          final textPainter = TextPainter(
            text: TextSpan(
              text: data,
              style: style.copyWith(
                fontSize: fontSize,
                letterSpacing: letterSpacing,
              ),
            ),
            maxLines: maxLines,
            textDirection: TextDirection.ltr,
          );

          textPainter.layout(maxWidth: constraints.maxWidth);
          if (!textPainter.didExceedMaxLines) {
            break;
          }
          fontSize -= 0.5;
          if (letterSpacing != null && letterSpacing > 0) {
            letterSpacing = letterSpacing - 0.1;
          }
        }

        return Text(
          data,
          style: style.copyWith(
            fontSize: fontSize,
            letterSpacing: letterSpacing,
          ),
          maxLines: maxLines,
          overflow: overflow,
        );
      },
    );
  }
}
