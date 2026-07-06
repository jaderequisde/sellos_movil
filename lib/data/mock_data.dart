import '../models/request.dart';

class TopClient {
  final String name;
  final int requests;

  TopClient({
    required this.name,
    required this.requests,
  });
}

class MonthlyTrend {
  final String month;
  final int requests;

  MonthlyTrend({
    required this.month,
    required this.requests,
  });
}

class DashboardStats {
  final int pending;
  final int approved;
  final int rejected;
  final int cancelled;
  final List<TopClient> topClients;
  final List<MonthlyTrend> monthlyTrend;

  DashboardStats({
    required this.pending,
    required this.approved,
    required this.rejected,
    required this.cancelled,
    required this.topClients,
    required this.monthlyTrend,
  });
}

final dashboardStats = DashboardStats(
  pending: 15,
  approved: 42,
  rejected: 8,
  cancelled: 5,
  topClients: [
    TopClient(name: 'Tech Solutions S.A.S', requests: 25),
    TopClient(name: 'Innovar Colombia Ltda', requests: 18),
    TopClient(name: 'Distribuidora El Sol', requests: 12),
    TopClient(name: 'Servicios Integrales JM', requests: 8),
    TopClient(name: 'Comercial Andina', requests: 7),
    TopClient(name: 'Tecnología Digital', requests: 6),
    TopClient(name: 'Importadora Nacional', requests: 5),
  ],
  monthlyTrend: [
    MonthlyTrend(month: 'Ene', requests: 8),
    MonthlyTrend(month: 'Feb', requests: 12),
    MonthlyTrend(month: 'Mar', requests: 10),
    MonthlyTrend(month: 'Abr', requests: 15),
    MonthlyTrend(month: 'May', requests: 18),
    MonthlyTrend(month: 'Jun', requests: 7),
  ],
);

final mockRequests = [
  Request(
    id: '1',
    sealName: 'TechNova Innovation',
    sealImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop',
    companyId: '1',
    companyName: 'Tech Solutions S.A.S',
    status: RequestStatus.pending,
    similarity: 15,
    createdAt: '2026-06-10',
    updatedAt: '2026-06-15',
    expiryDate: '2031-06-10',
    timeline: [
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-06-10',
        description: 'Solicitud recibida y en revisión inicial',
      ),
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-06-12',
        description: 'Análisis de similitud completado (15% similar)',
      ),
    ],
  ),
  Request(
    id: '2',
    sealName: 'Distribuciones Premium',
    sealImage: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=200&h=200&fit=crop',
    companyId: '2',
    companyName: 'Innovar Colombia Ltda',
    status: RequestStatus.approved,
    similarity: 8,
    createdAt: '2026-05-20',
    updatedAt: '2026-06-05',
    expiryDate: '2031-05-20',
    timeline: [
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-05-20',
        description: 'Solicitud recibida y en revisión inicial',
      ),
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-05-22',
        description: 'Análisis de similitud completado (8% similar)',
      ),
      TimelineEvent(
        status: RequestStatus.approved,
        date: '2026-06-05',
        description: 'Solicitud aprobada - Certificado emitido',
      ),
    ],
  ),
  Request(
    id: '3',
    sealName: 'Global Trade Mark',
    sealImage: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop',
    companyId: '3',
    companyName: 'Distribuidora El Sol',
    status: RequestStatus.rejected,
    similarity: 87,
    createdAt: '2026-04-15',
    updatedAt: '2026-04-25',
    expiryDate: '',
    timeline: [
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-04-15',
        description: 'Solicitud recibida y en revisión inicial',
      ),
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-04-18',
        description: 'Análisis de similitud completado (87% similar)',
      ),
      TimelineEvent(
        status: RequestStatus.rejected,
        date: '2026-04-25',
        description: 'Solicitud rechazada - Alta similitud con marca existente',
      ),
    ],
  ),
  Request(
    id: '4',
    sealName: 'Express Solutions',
    sealImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop',
    companyId: '1',
    companyName: 'Tech Solutions S.A.S',
    status: RequestStatus.cancelled,
    similarity: 25,
    createdAt: '2026-03-10',
    updatedAt: '2026-03-20',
    expiryDate: '',
    timeline: [
      TimelineEvent(
        status: RequestStatus.pending,
        date: '2026-03-10',
        description: 'Solicitud recibida y en revisión inicial',
      ),
      TimelineEvent(
        status: RequestStatus.cancelled,
        date: '2026-03-20',
        description: 'Solicitud cancelada por el cliente',
      ),
    ],
  ),
];
