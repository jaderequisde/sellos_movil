import 'package:flutter/material.dart';
import '../models/request.dart';

class StatusBadge extends StatelessWidget {
  final RequestStatus status;
  final bool small;

  const StatusBadge({super.key, required this.status, this.small = false});

  @override
  Widget build(BuildContext context) {
    Color backgroundColor;
    String label;

    switch (status) {
      case RequestStatus.pending:
        backgroundColor = const Color(0xFFF59E0B);
        label = 'En Proceso';
        break;
      case RequestStatus.approved:
        backgroundColor = const Color(0xFF10B981);
        label = 'Aprobada';
        break;
      case RequestStatus.rejected:
        backgroundColor = const Color(0xFFDC2626);
        label = 'No Aprobada';
        break;
      case RequestStatus.cancelled:
        backgroundColor = const Color(0xFF6B7280);
        label = 'Cancelada';
        break;
    }

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: small ? 8 : 12,
        vertical: small ? 4 : 6,
      ),
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        label,
        style: TextStyle(
          color: Colors.white,
          fontSize: small ? 10 : 12,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }
}
