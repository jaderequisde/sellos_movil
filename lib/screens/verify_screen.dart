import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:file_picker/file_picker.dart';
import '../widgets/custom_app_bar.dart';
import 'home_screen.dart';
import 'requests_screen.dart';
import 'profile_screen.dart';

enum VerifyStep { capture, processing, result, requestForm, success }

class VerifyScreen extends StatefulWidget {
  const VerifyScreen({super.key});

  @override
  State<VerifyScreen> createState() => _VerifyScreenState();
}

class _VerifyScreenState extends State<VerifyScreen> {
  VerifyStep _step = VerifyStep.capture;
  File? _selectedImage;
  String? _imageFileName;
  double _progress = 0;
  String _mlStage = 'Preprocesando imagen...';
  int _similarity = 0;
  int _uploadCount = 0;

  final _sealNameController = TextEditingController();
  final Map<String, PlatformFile?> _documents = {};

  final _stages = [
    'Preprocesando imagen...',
    'Extrayendo características...',
    'Comparando con BD...',
    'Calculando similitud...',
    'Generando reporte...',
  ];

  final _companyDocs = [
    {'id': 'poder', 'label': 'Carta de solicitud / Poder notarial', 'required': true},
    {'id': 'rut', 'label': 'RUT de la empresa', 'required': true},
    {'id': 'camara', 'label': 'Cámara de comercio (máx. 30 días)', 'required': true},
    {'id': 'cedula', 'label': 'Cédula del representante legal', 'required': true},
    {'id': 'extra', 'label': 'Documentos adicionales', 'required': false},
  ];

  bool get _isAvailable => _similarity < 40;
  bool get _docsOk =>
      _companyDocs.where((d) => d['required'] as bool).every((d) => _documents[d['id']] != null);

  Future<void> _pickImage(ImageSource source) async {
    final ImagePicker picker = ImagePicker();
    final XFile? image = await picker.pickImage(source: source);
    if (image != null) {
      _processImage(File(image.path), image.name);
    }
  }

  void _processImage(File image, String fileName) {
    setState(() {
      _selectedImage = image;
      _imageFileName = fileName;
      _step = VerifyStep.processing;
      _progress = 0;
      _mlStage = _stages[0];
    });

    int stageIndex = 0;
    Timer.periodic(const Duration(milliseconds: 120), (timer) {
      setState(() {
        _progress += 5;
        int newStageIndex = (_progress / 20).floor().clamp(0, _stages.length - 1);
        if (newStageIndex != stageIndex) {
          stageIndex = newStageIndex;
          _mlStage = _stages[stageIndex];
        }

        if (_progress >= 100) {
          timer.cancel();
          Future.delayed(const Duration(milliseconds: 400), () {
            setState(() {
              _uploadCount++;
              _similarity = _uploadCount % 2 == 1
                  ? 75 + (DateTime.now().millisecond % 20)
                  : 5 + (DateTime.now().millisecond % 25);
              _step = VerifyStep.result;
            });
          });
        }
      });
    });
  }

  Future<void> _pickDocument(String docId) async {
    FilePickerResult? result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: ['pdf', 'jpg', 'jpeg', 'png'],
    );
    if (result != null) {
      setState(() {
        _documents[docId] = result.files.first;
      });
    }
  }

  void _removeDocument(String docId) {
    setState(() {
      _documents[docId] = null;
    });
  }

  void _reset() {
    setState(() {
      _step = VerifyStep.capture;
      _selectedImage = null;
      _imageFileName = null;
      _progress = 0;
      _similarity = 0;
      _sealNameController.clear();
      _documents.clear();
    });
  }

  void _submitRequest() {
    if (_sealNameController.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Ingresa el nombre del sello')),
      );
      return;
    }
    if (!_docsOk) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Adjunta los documentos requeridos de la empresa')),
      );
      return;
    }

    setState(() {
      _step = VerifyStep.success;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFEFF4FB),
      appBar: CustomAppBar(
        title: 'Verificar Sello',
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
        child: _buildStepContent(),
      ),
      bottomNavigationBar: _buildBottomNav(context, 1),
    );
  }

  Widget _buildStepContent() {
    switch (_step) {
      case VerifyStep.capture:
        return _buildCaptureStep();
      case VerifyStep.processing:
        return _buildProcessingStep();
      case VerifyStep.result:
        return _buildResultStep();
      case VerifyStep.requestForm:
        return _buildRequestFormStep();
      case VerifyStep.success:
        return _buildSuccessStep();
    }
  }

  Widget _buildCaptureStep() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Búsqueda inteligente con Machine Learning',
          style: TextStyle(
            fontSize: 14,
            color: Colors.grey[600],
          ),
        ),
        const SizedBox(height: 16),
        GestureDetector(
          onTap: () => _pickImage(ImageSource.gallery),
          child: Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: const Color(0xFFFAFCFF),
              border: Border.all(color: const Color(0xFFD5E0F0), width: 2, style: BorderStyle.solid),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.all(32),
            child: Column(
              children: [
                Container(
                  width: 64,
                  height: 64,
                  decoration: BoxDecoration(
                    color: const Color(0xFFEBF5FF),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: const Icon(
                    Icons.image,
                    color: Color(0xFF1B6FD4),
                    size: 32,
                  ),
                ),
                const SizedBox(height: 12),
                const Text(
                  'Toca para seleccionar imagen',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF4A5568),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'PNG, JPG, SVG • máx. 10 MB',
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.grey[500],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Row(
          children: [
            Expanded(
              child: SizedBox(
                height: 48,
                child: ElevatedButton.icon(
                  onPressed: () => _pickImage(ImageSource.camera),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1B6FD4),
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                  icon: const Icon(Icons.camera_alt, size: 18),
                  label: const Text('Cámara'),
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: SizedBox(
                height: 48,
                child: OutlinedButton.icon(
                  onPressed: () => _pickImage(ImageSource.gallery),
                  style: OutlinedButton.styleFrom(
                    side: const BorderSide(color: Color(0xFFD5E0F0)),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                  icon: const Icon(Icons.image, size: 18),
                  label: const Text('Galería'),
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Container(
          width: double.infinity,
          decoration: BoxDecoration(
            color: const Color(0xFFEBF5FF),
            border: Border.all(color: const Color(0xFFB8D4F3)),
            borderRadius: BorderRadius.circular(12),
          ),
          padding: const EdgeInsets.all(16),
          child: Text(
            'El sistema compara tu sello con la base de datos usando IA para detectar similitudes visuales.',
            style: TextStyle(
              fontSize: 12,
              color: Colors.grey[700],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildProcessingStep() {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: const Color(0xFFD5E0F0)),
        borderRadius: BorderRadius.circular(16),
      ),
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          Stack(
            alignment: Alignment.center,
            children: [
              SizedBox(
                width: 80,
                height: 80,
                child: CircularProgressIndicator(
                  value: _progress / 100,
                  strokeWidth: 6,
                  color: const Color(0xFF1B6FD4),
                  backgroundColor: const Color(0xFFD5E0F0),
                ),
              ),
              Text(
                '${_progress.round()}%',
                style: const TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF1B6FD4),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          const Text(
            'Analizando con ML',
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w600,
              color: Color(0xFF4A5568),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            _mlStage,
            style: TextStyle(
              fontSize: 12,
              color: Colors.grey[500],
            ),
          ),
          const SizedBox(height: 24),
          if (_selectedImage != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: Image.file(
                _selectedImage!,
                width: 160,
                height: 160,
                fit: BoxFit.contain,
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildResultStep() {
    Color resultColor = _isAvailable ? const Color(0xFF10B981) : const Color(0xFFDC2626);
    Color bgColor = _isAvailable ? const Color(0xFFECFDF5) : const Color(0xFFFEE2E2);
    Color borderColor = _isAvailable ? const Color(0xFFA7F3D0) : const Color(0xFFFCA5A5);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: double.infinity,
          decoration: BoxDecoration(
            color: bgColor,
            border: Border.all(color: borderColor, width: 2),
            borderRadius: BorderRadius.circular(16),
          ),
          padding: const EdgeInsets.all(20),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: _isAvailable ? const Color(0xFFA7F3D0) : const Color(0xFFFCA5A5),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(
                  _isAvailable ? Icons.check_circle : Icons.warning,
                  color: resultColor,
                  size: 24,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      _isAvailable ? 'Sello Disponible' : 'Posible Conflicto',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: _isAvailable ? const Color(0xFF065F46) : const Color(0xFF7F1D1D),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      _isAvailable
                          ? 'Sin coincidencias significativas. Puedes crear la solicitud de registro.'
                          : 'Alta similitud detectada. No es posible registrar este sello.',
                      style: TextStyle(
                        fontSize: 12,
                        color: _isAvailable ? const Color(0xFF047857) : const Color(0xFF991B1B),
                      ),
                    ),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '$_similarity%',
                    style: TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                      color: _similarity < 40
                          ? const Color(0xFF10B981)
                          : _similarity < 70
                              ? const Color(0xFFF59E0B)
                              : const Color(0xFFDC2626),
                    ),
                  ),
                  Text(
                    'similitud',
                    style: TextStyle(
                      fontSize: 10,
                      color: Colors.grey[500],
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        if (_selectedImage != null)
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border.all(color: const Color(0xFFD5E0F0)),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Imagen analizada',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: Colors.grey[600],
                  ),
                ),
                const SizedBox(height: 8),
                ClipRRect(
                  borderRadius: BorderRadius.circular(12),
                  child: Image.file(
                    _selectedImage!,
                    width: double.infinity,
                    height: 192,
                    fit: BoxFit.contain,
                  ),
                ),
              ],
            ),
          ),
        const SizedBox(height: 16),
        if (_isAvailable)
          SizedBox(
            width: double.infinity,
            height: 48,
            child: ElevatedButton.icon(
              onPressed: () {
                setState(() {
                  _step = VerifyStep.requestForm;
                });
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF10B981),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              icon: const Icon(Icons.description, size: 18),
              label: const Text('Crear solicitud de registro'),
            ),
          ),
        if (_isAvailable) const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          height: 44,
          child: OutlinedButton(
            onPressed: _reset,
            style: OutlinedButton.styleFrom(
              side: const BorderSide(color: Color(0xFFD5E0F0)),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: const Text('Verificar otro sello'),
          ),
        ),
      ],
    );
  }

  Widget _buildRequestFormStep() {
    return Form(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GestureDetector(
            onTap: () {
              setState(() {
                _step = VerifyStep.result;
              });
            },
            child: Row(
              children: [
                const Icon(Icons.arrow_back, size: 16, color: Colors.grey),
                const SizedBox(width: 4),
                Text(
                  'Volver',
                  style: TextStyle(
                    fontSize: 14,
                    color: Colors.grey[600],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border.all(color: const Color(0xFFD5E0F0)),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(Icons.person, size: 16, color: Color(0xFF1B6FD4)),
                    const SizedBox(width: 8),
                    const Text(
                      'Datos del solicitante',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                        color: Color(0xFF4A5568),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Container(
                  width: double.infinity,
                  decoration: BoxDecoration(
                    color: Colors.grey[100],
                    border: Border.all(color: Colors.grey[300]!),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  padding: const EdgeInsets.all(10),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Persona que realiza la solicitud',
                        style: TextStyle(
                          fontSize: 10,
                          color: Colors.grey[500],
                        ),
                      ),
                      const SizedBox(height: 2),
                      const Text(
                        'María López',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFF2D3748),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  width: double.infinity,
                  decoration: BoxDecoration(
                    color: Colors.grey[100],
                    border: Border.all(color: Colors.grey[300]!),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  padding: const EdgeInsets.all(10),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Empresa solicitante',
                        style: TextStyle(
                          fontSize: 10,
                          color: Colors.grey[500],
                        ),
                      ),
                      const SizedBox(height: 2),
                      const Text(
                        'Tech Solutions S.A.S',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFF2D3748),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  width: double.infinity,
                  decoration: BoxDecoration(
                    color: const Color(0xFFECFDF5),
                    border: Border.all(color: const Color(0xFFA7F3D0)),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  padding: const EdgeInsets.all(10),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Resultado del análisis',
                        style: TextStyle(
                          fontSize: 10,
                          color: Colors.green[700],
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '$_similarity% similitud • Disponible',
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.bold,
                          color: Color(0xFF047857),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border.all(color: const Color(0xFFD5E0F0)),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Sello a registrar',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF4A5568),
                  ),
                ),
                const SizedBox(height: 12),
                if (_selectedImage != null)
                  Container(
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: Colors.grey[100],
                      border: Border.all(color: Colors.grey[300]!),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    padding: const EdgeInsets.all(12),
                    child: Row(
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(8),
                          child: Image.file(
                            _selectedImage!,
                            width: 48,
                            height: 48,
                            fit: BoxFit.contain,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Imagen cargada',
                                style: TextStyle(
                                  fontSize: 10,
                                  color: Colors.grey[500],
                                ),
                              ),
                              if (_imageFileName != null)
                                Text(
                                  _imageFileName!,
                                  style: const TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w500,
                                    color: Color(0xFF4A5568),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                const SizedBox(height: 12),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Nombre del sello / marca *',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    const SizedBox(height: 8),
                    TextFormField(
                      controller: _sealNameController,
                      decoration: InputDecoration(
                        hintText: 'Nombre comercial del sello',
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border.all(color: const Color(0xFFD5E0F0)),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Documentos de la empresa',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF4A5568),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Los marcados con * son obligatorios para tramitar la solicitud.',
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.grey[500],
                  ),
                ),
                const SizedBox(height: 12),
                ..._companyDocs.map((doc) {
                  final docId = doc['id'] as String;
                  final file = _documents[docId];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Container(
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: file != null ? const Color(0xFFECFDF5) : const Color(0xFFFAFCFF),
                        border: Border.all(
                          color: file != null ? const Color(0xFFA7F3D0) : const Color(0xFFD5E0F0),
                        ),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      padding: const EdgeInsets.all(12),
                      child: Row(
                        children: [
                          Container(
                            width: 32,
                            height: 32,
                            decoration: BoxDecoration(
                              color: file != null ? const Color(0xFFA7F3D0) : const Color(0xFFEBF5FF),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Icon(
                              file != null ? Icons.check_circle : Icons.description,
                              color: file != null ? const Color(0xFF059669) : const Color(0xFF1B6FD4),
                              size: 16,
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text.rich(
                                  TextSpan(
                                    children: [
                                      TextSpan(
                                        text: doc['label'] as String,
                                        style: const TextStyle(
                                          fontSize: 12,
                                          fontWeight: FontWeight.w500,
                                          color: Color(0xFF2D3748),
                                        ),
                                      ),
                                      if (doc['required'] as bool)
                                        const TextSpan(
                                          text: ' *',
                                          style: TextStyle(
                                            color: Color(0xFFDC2626),
                                          ),
                                        ),
                                    ],
                                  ),
                                ),
                                if (file != null) ...[
                                  const SizedBox(height: 2),
                                  Text(
                                    file.name,
                                    style: TextStyle(
                                      fontSize: 10,
                                      color: Colors.grey[500],
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                  ),
                                ],
                              ],
                            ),
                          ),
                          if (file != null)
                            GestureDetector(
                              onTap: () => _removeDocument(docId),
                              child: Padding(
                                padding: const EdgeInsets.all(4),
                                child: Icon(
                                  Icons.delete,
                                  size: 14,
                                  color: Colors.grey[500],
                                ),
                              ),
                            )
                          else
                            GestureDetector(
                              onTap: () => _pickDocument(docId),
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                                decoration: BoxDecoration(
                                  color: const Color(0xFF1B6FD4),
                                  borderRadius: BorderRadius.circular(8),
                                ),
                                child: const Text(
                                  'Adjuntar',
                                  style: TextStyle(
                                    color: Colors.white,
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                              ),
                            ),
                        ],
                      ),
                    ),
                  );
                }),
              ],
            ),
          ),
          const SizedBox(height: 24),
          SizedBox(
            width: double.infinity,
            height: 48,
            child: ElevatedButton(
              onPressed: _submitRequest,
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF1B6FD4),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: const Text('Enviar Solicitud'),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSuccessStep() {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: const Color(0xFFD5E0F0)),
        borderRadius: BorderRadius.circular(16),
      ),
      padding: const EdgeInsets.all(32),
      child: Column(
        children: [
          Container(
            width: 64,
            height: 64,
            decoration: const BoxDecoration(
              color: Color(0xFFA7F3D0),
              shape: BoxShape.circle,
            ),
            child: const Icon(
              Icons.check_circle,
              size: 36,
              color: Color(0xFF059669),
            ),
          ),
          const SizedBox(height: 16),
          const Text(
            '¡Solicitud Enviada!',
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.bold,
              color: Color(0xFF1A202C),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Tu solicitud para "${_sealNameController.text}" fue registrada. Recibirás una notificación cuando sea revisada.',
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 14,
              color: Colors.grey[600],
            ),
          ),
          const SizedBox(height: 20),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: const Color(0xFFEBF5FF),
              border: Border.all(color: const Color(0xFFB8D4F3)),
              borderRadius: BorderRadius.circular(12),
            ),
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: 'Solicitante: ',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                      TextSpan(
                        text: 'María López',
                        style: TextStyle(
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                const Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: 'Empresa: ',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                      TextSpan(
                        text: 'Tech Solutions S.A.S',
                        style: TextStyle(
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: 'Sello: ',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                      TextSpan(
                        text: _sealNameController.text,
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: 'Similitud detectada: ',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                      TextSpan(
                        text: '$_similarity%',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: 'Documentos adjuntos: ',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                      TextSpan(
                        text: '${_documents.values.where((f) => f != null).length}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF1B6FD4),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          SizedBox(
            width: double.infinity,
            height: 48,
            child: ElevatedButton(
              onPressed: () {
                Navigator.pushReplacement(
                  context,
                  MaterialPageRoute(
                    builder: (context) => const RequestsScreen(),
                  ),
                );
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF1B6FD4),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: const Text('Ver mis solicitudes'),
            ),
          ),
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 44,
            child: OutlinedButton(
              onPressed: _reset,
              style: OutlinedButton.styleFrom(
                side: const BorderSide(color: Color(0xFFD5E0F0)),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: const Text('Nueva verificación'),
            ),
          ),
        ],
      ),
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
                onTap: () {},
              ),
              _buildNavItem(
                icon: Icons.description,
                label: 'Solicitudes',
                isActive: currentIndex == 2,
                onTap: () {
                  Navigator.pushReplacement(
                    context,
                    MaterialPageRoute(
                      builder: (context) => const RequestsScreen(),
                    ),
                  );
                },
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
