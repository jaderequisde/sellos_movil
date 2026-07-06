import 'package:flutter/material.dart';
import '../data/mock_data.dart';
import '../models/request.dart';
import '../widgets/status_badge.dart';
import '../widgets/custom_app_bar.dart';
import 'request_detail_screen.dart';
import 'home_screen.dart';
import 'verify_screen.dart';
import 'profile_screen.dart';

class RequestsScreen extends StatefulWidget {
  const RequestsScreen({super.key});

  @override
  State<RequestsScreen> createState() => _RequestsScreenState();
}

class _RequestsScreenState extends State<RequestsScreen> {
  String _searchQuery = '';
  String _statusFilter = 'all';

  @override
  Widget build(BuildContext context) {
    final filteredRequests = mockRequests.where((request) {
      final matchesSearch = request.sealName.toLowerCase().contains(_searchQuery.toLowerCase());
      bool matchesStatus;
      switch (_statusFilter) {
        case 'pending':
          matchesStatus = request.status == RequestStatus.pending;
          break;
        case 'approved':
          matchesStatus = request.status == RequestStatus.approved;
          break;
        case 'rejected':
          matchesStatus = request.status == RequestStatus.rejected;
          break;
        case 'cancelled':
          matchesStatus = request.status == RequestStatus.cancelled;
          break;
        default:
          matchesStatus = true;
      }
      return matchesSearch && matchesStatus;
    }).toList();

    Color similarityColor(int similarity) {
      if (similarity < 40) return const Color(0xFF059669);
      if (similarity < 70) return const Color(0xFFD97706);
      return const Color(0xFFDC2626);
    }

    return Scaffold(
      backgroundColor: const Color(0xFFEFF4FB),
      appBar: CustomAppBar(
        title: 'Mis Solicitudes',
        subtitle: 'HEYDY CODE ACADEMY',
        showBackButton: true,
        onBackPressed: () {
          Navigator.pushReplacement(
            context,
            MaterialPageRoute(
              builder: (context) => const HomeScreen(),
            ),
          );
        },
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Seguimiento de tus registros de sellos',
              style: TextStyle(
                fontSize: 14,
                color: Colors.grey[600],
              ),
            ),
            const SizedBox(height: 16),
            TextFormField(
              decoration: InputDecoration(
                hintText: 'Buscar por nombre de sello...',
                prefixIcon: const Icon(Icons.search, size: 18, color: Colors.grey),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: Color(0xFFD5E0F0)),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: Color(0xFFD5E0F0)),
                ),
                filled: true,
                fillColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
              ),
              onChanged: (value) {
                setState(() {
                  _searchQuery = value;
                });
              },
            ),
            const SizedBox(height: 12),
            Container(
              width: double.infinity,
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFD5E0F0)),
              ),
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: DropdownButtonHideUnderline(
                child: DropdownButton<String>(
                  value: _statusFilter,
                  isExpanded: true,
                  icon: const Icon(Icons.arrow_drop_down, size: 18),
                  items: const [
                    DropdownMenuItem(value: 'all', child: Text('Todos los Estados')),
                    DropdownMenuItem(value: 'pending', child: Text('En Proceso')),
                    DropdownMenuItem(value: 'approved', child: Text('Aprobadas')),
                    DropdownMenuItem(value: 'rejected', child: Text('No Aprobadas')),
                    DropdownMenuItem(value: 'cancelled', child: Text('Canceladas')),
                  ],
                  onChanged: (value) {
                    if (value != null) {
                      setState(() {
                        _statusFilter = value;
                      });
                    }
                  },
                ),
              ),
            ),
            const SizedBox(height: 16),
            Text(
              '${filteredRequests.length} solicitud${filteredRequests.length != 1 ? 'es' : ''}',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w500,
                color: Colors.grey[500],
              ),
            ),
            const SizedBox(height: 16),
            if (filteredRequests.isEmpty)
              Center(
                child: Column(
                  children: [
                    const SizedBox(height: 48),
                    Container(
                      width: 56,
                      height: 56,
                      decoration: BoxDecoration(
                        color: const Color(0xFFEBF5FF),
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: const Icon(
                        Icons.search_off,
                        size: 28,
                        color: Color(0xFF1B6FD4),
                      ),
                    ),
                    const SizedBox(height: 12),
                    const Text(
                      'Sin resultados',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w500,
                        color: Color(0xFF4A5568),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'No se encontraron solicitudes con ese filtro',
                      style: TextStyle(
                        fontSize: 14,
                        color: Colors.grey[500],
                      ),
                    ),
                    const SizedBox(height: 48),
                  ],
                ),
              )
            else
              ...filteredRequests.map((request) {
                return Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: GestureDetector(
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (context) => RequestDetailScreen(request: request),
                        ),
                      );
                    },
                    child: Container(
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: const Color(0xFFD5E0F0)),
                      ),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Stack(
                            children: [
                              Container(
                                width: double.infinity,
                                height: 128,
                                decoration: BoxDecoration(
                                  color: Colors.grey[100],
                                  borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                                ),
                                child: Image.network(
                                  request.sealImage,
                                  fit: BoxFit.cover,
                                ),
                              ),
                              Positioned(
                                top: 12,
                                right: 12,
                                child: Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: similarityColor(request.similarity),
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: Text(
                                    '${request.similarity}% similar',
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 11,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                ),
                              ),
                            ],
                          ),
                          Padding(
                            padding: const EdgeInsets.all(16),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            request.sealName,
                                            style: const TextStyle(
                                              fontSize: 15,
                                              fontWeight: FontWeight.w600,
                                              color: Color(0xFF1A202C),
                                            ),
                                          ),
                                          const SizedBox(height: 4),
                                          Text(
                                            request.companyName,
                                            style: TextStyle(
                                              fontSize: 13,
                                              color: Colors.grey[600],
                                            ),
                                          ),
                                        ],
                                      ),
                                    ),
                                    const SizedBox(width: 8),
                                    Icon(
                                      Icons.chevron_right,
                                      size: 16,
                                      color: Colors.grey[400],
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 12),
                                Row(
                                  children: [
                                    StatusBadge(
                                      status: request.status,
                                      small: true,
                                    ),
                                    const Spacer(),
                                    Text(
                                      request.createdAt,
                                      style: TextStyle(
                                        fontSize: 11,
                                        color: Colors.grey[500],
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                );
              }),
            const SizedBox(height: 8),
          ],
        ),
      ),
      bottomNavigationBar: _buildBottomNav(context, 2),
    );
  }

  Widget _buildBottomNav(BuildContext context, int currentIndex) {
    return Container(
      decoration: const BoxDecoration(
        color: Color.fromRGBO(6, 18, 40, 0.97),
        border: Border(
          top: BorderSide(
            color: Color.fromRGBO(255, 255, 255, 0.08),
            width: 1,
          ),
        ),
      ),
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavItem(
                icon: Icons.home,
                label: 'Inicio',
                isActive: currentIndex == 0,
                onTap: () {
                  Navigator.pushReplacement(
                    context,
                    MaterialPageRoute(
                      builder: (context) => const HomeScreen(),
                    ),
                  );
                },
              ),
              _buildNavItem(
                icon: Icons.verified,
                label: 'Verificar',
                isActive: currentIndex == 1,
                onTap: () {
                  Navigator.pushReplacement(
                    context,
                    MaterialPageRoute(
                      builder: (context) => const VerifyScreen(),
                    ),
                  );
                },
              ),
              _buildNavItem(
                icon: Icons.description,
                label: 'Solicitudes',
                isActive: currentIndex == 2,
                onTap: () {},
              ),
              _buildNavItem(
                icon: Icons.person,
                label: 'Perfil',
                isActive: currentIndex == 3,
                onTap: () {
                  Navigator.pushReplacement(
                    context,
                    MaterialPageRoute(
                      builder: (context) => const ProfileScreen(),
                    ),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem({
    required IconData icon,
    required String label,
    required bool isActive,
    required VoidCallback onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              color: isActive
                  ? const Color(0xFFF2B544)
                  : const Color.fromRGBO(180, 205, 240, 0.5),
              size: 20,
            ),
            if (isActive)
              Container(
                margin: const EdgeInsets.only(top: 4),
                width: 4,
                height: 4,
                decoration: const BoxDecoration(
                  color: Color(0xFFF2B544),
                  shape: BoxShape.circle,
                ),
              ),
            const SizedBox(height: 4),
            Text(
              label,
              style: TextStyle(
                fontSize: 10.5,
                fontWeight: FontWeight.w500,
                color: isActive
                    ? const Color(0xFFF2B544)
                    : const Color.fromRGBO(180, 205, 240, 0.5),
                height: 1,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
