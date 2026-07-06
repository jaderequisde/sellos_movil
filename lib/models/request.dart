enum RequestStatus { pending, approved, rejected, cancelled }

class TimelineEvent {
  final RequestStatus status;
  final String date;
  final String description;

  TimelineEvent({
    required this.status,
    required this.date,
    required this.description,
  });
}

class Request {
  final String id;
  final String sealName;
  final String sealImage;
  final String companyId;
  final String companyName;
  final RequestStatus status;
  final int similarity;
  final String createdAt;
  final String updatedAt;
  final String expiryDate;
  final List<TimelineEvent> timeline;

  Request({
    required this.id,
    required this.sealName,
    required this.sealImage,
    required this.companyId,
    required this.companyName,
    required this.status,
    required this.similarity,
    required this.createdAt,
    required this.updatedAt,
    required this.expiryDate,
    required this.timeline,
  });
}
