import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { WebLayout } from "../components/web-layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import {
  Upload, Loader2, AlertCircle, CheckCircle, FileText,
  ArrowRight, ArrowLeft, ImageIcon, Trash2, File, User,
} from "lucide-react";
import { toast } from "sonner";

type Step = "upload" | "processing" | "results" | "request" | "success";

interface DocFile { name: string; size: string; file: File; }

// Documentos que debe aportar la empresa (no el sistema los tiene)
const companyDocs = [
  { id: "poder",  label: "Carta de solicitud / Poder notarial", required: true },
  { id: "rut",    label: "RUT de la empresa",                   required: true },
  { id: "camara", label: "Cámara de comercio (máx. 30 días)",   required: true },
  { id: "cedula", label: "Cédula del representante legal",       required: true },
  { id: "extra",  label: "Documentos adicionales",              required: false },
];

const niZaClasses = [
  "Clase 1 – Productos químicos", "Clase 2 – Pinturas", "Clase 3 – Cosméticos",
  "Clase 5 – Productos farmacéuticos", "Clase 9 – Aparatos científicos",
  "Clase 16 – Papel e impresos", "Clase 25 – Vestimenta", "Clase 35 – Publicidad",
  "Clase 36 – Finanzas y seguros", "Clase 41 – Educación", "Clase 42 – Tecnología",
  "Clase 44 – Servicios médicos",
];

function fmtBytes(bytes: number) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function useCurrentUser() {
  try {
    const raw = localStorage.getItem("sellos_user");
    if (raw) return JSON.parse(raw) as { name: string; email: string };
  } catch {}
  return { name: "Administrador", email: "admin@heydycode.com" };
}

// Alternates: odd uploads = high similarity (conflict), even = low (available)
let uploadCount = 0;
function nextSimilarity() {
  uploadCount++;
  return uploadCount % 2 === 1
    ? 75 + Math.floor(Math.random() * 20)  // 75–94 → conflict
    : 5  + Math.floor(Math.random() * 25); // 5–29  → available
}

export function Validation() {
  const navigate = useNavigate();
  const user = useCurrentUser();

  const [step, setStep] = useState<Step>("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [progress, setProgress] = useState(0);
  const [mlStage, setMlStage] = useState("");
  const [similarity, setSimilarity] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [sealName, setSealName] = useState("");
  const [niZaClass, setNiZaClass] = useState("");
  const [description, setDescription] = useState("");
  const [docs, setDocs] = useState<Record<string, DocFile | null>>(
    Object.fromEntries(companyDocs.map((d) => [d.id, null]))
  );
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Solo se aceptan imágenes (PNG, JPG, SVG)"); return; }
    if (file.size > 10 * 1024 * 1024) { toast.error("La imagen no puede superar 10 MB"); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setUploadedFileName(file.name);
      setStep("processing");
      runML();
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (f) handleFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    const f = e.dataTransfer.files[0]; if (f) handleFile(f);
  };

  const mlStages = [
    "Preprocesando imagen...",
    "Extrayendo características visuales...",
    "Comparando con base de datos...",
    "Calculando índice de similitud...",
    "Generando reporte...",
  ];

  const runML = () => {
    let p = 0, si = 0;
    setMlStage(mlStages[0]);
    const iv = setInterval(() => {
      p += 5; setProgress(p);
      const ns = Math.min(Math.floor(p / 20), mlStages.length - 1);
      if (ns !== si) { si = ns; setMlStage(mlStages[si]); }
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => { setSimilarity(nextSimilarity()); setStep("results"); }, 400);
      }
    }, 120);
  };

  const handleReset = () => {
    setStep("upload"); setUploadedImage(null); setUploadedFileName("");
    setProgress(0); setSimilarity(0); setMlStage("");
    setSealName(""); setNiZaClass(""); setDescription("");
    setDocs(Object.fromEntries(companyDocs.map((d) => [d.id, null])));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDocUpload = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setDocs((prev) => ({ ...prev, [docId]: { name: file.name, size: fmtBytes(file.size), file } }));
  };

  const requiredFilled = companyDocs.filter((d) => d.required).every((d) => docs[d.id] !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sealName || !niZaClass) { toast.error("Completa los campos obligatorios del sello"); return; }
    if (!requiredFilled) { toast.error("Adjunta todos los documentos requeridos de la empresa"); return; }
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setStep("success"); }, 1800);
  };

  const isAvailable = similarity < 40;

  const stepOrder = ["upload", "processing", "results", "request"];
  const currentStepIdx = stepOrder.indexOf(step);

  return (
    <WebLayout>
      <div className="p-4 md:p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-900">Validación Inteligente de Sellos</h1>
          <p className="text-gray-500 mt-1 text-sm">Sistema de Machine Learning para verificación de similitud</p>
        </div>

        {/* Stepper */}
        {step !== "success" && (
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {["Cargar imagen", "Análisis ML", "Resultados", "Solicitud"].map((label, i) => {
              const done = currentStepIdx > i;
              const active = currentStepIdx === i;
              return (
                <div key={label} className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: done ? "#059669" : active ? "#1B6FD4" : "#E8EFF9", color: done || active ? "#fff" : "#94a3b8" }}>
                      {done ? <CheckCircle className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className="text-xs font-medium whitespace-nowrap"
                      style={{ color: active ? "#1B6FD4" : done ? "#059669" : "#94a3b8" }}>
                      {label}
                    </span>
                  </div>
                  {i < 3 && <div className="w-8 h-px bg-gray-200 flex-shrink-0" />}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Upload ── */}
        {step === "upload" && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader><CardTitle>Cargar Imagen del Sello</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div
                className="border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer"
                style={{ borderColor: isDragging ? "#1B6FD4" : "#D5E0F0", background: isDragging ? "#EEF4FF" : "#FAFCFF" }}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
                <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4" style={{ background: "#EEF4FF" }}>
                  <ImageIcon className="w-8 h-8 text-[#1B6FD4]" />
                </div>
                <p className="text-base font-semibold text-gray-700 mb-1">
                  {isDragging ? "Suelta la imagen aquí" : "Arrastra o haz clic para seleccionar"}
                </p>
                <p className="text-sm text-gray-400">PNG, JPG, SVG · máximo 10 MB</p>
                <Button className="mt-4 bg-[#1B6FD4] hover:bg-[#155db8]"
                  onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                  <Upload className="w-4 h-4 mr-2" /> Seleccionar imagen
                </Button>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-700">
                <strong>¿Cómo funciona?</strong> El modelo ML analiza el sello y lo compara con toda la base de datos registrada para detectar similitudes visuales y patrones comunes.
              </div>
            </CardContent>
          </Card>
        )}

        {/* ── Processing ── */}
        {step === "processing" && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader><CardTitle>Analizando con Machine Learning</CardTitle></CardHeader>
            <CardContent className="space-y-6 py-4">
              <div className="flex justify-center">
                <div className="relative w-20 h-20">
                  <Loader2 className="w-20 h-20 text-[#1B6FD4] animate-spin absolute inset-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#1B6FD4]">{progress}%</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{mlStage}</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-3 rounded-full" />
              </div>
              {uploadedImage && (
                <div className="flex justify-center">
                  <img src={uploadedImage} alt="Analizando" className="w-48 h-48 object-contain rounded-xl border" />
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* ── Results ── */}
        {step === "results" && (
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Result banner */}
            <Card>
              <CardContent className="p-6">
                <div className={`flex items-center gap-5 p-5 rounded-2xl ${isAvailable ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${isAvailable ? "bg-emerald-100" : "bg-red-100"}`}>
                    {isAvailable
                      ? <CheckCircle className="w-8 h-8 text-emerald-600" />
                      : <AlertCircle className="w-8 h-8 text-red-600" />}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${isAvailable ? "text-emerald-900" : "text-red-900"}`}>
                      {isAvailable ? "Sello Disponible para Registro" : "Posible Conflicto Detectado"}
                    </h3>
                    <p className={`text-sm mt-1 ${isAvailable ? "text-emerald-700" : "text-red-700"}`}>
                      {isAvailable
                        ? "No se encontraron coincidencias significativas en la base de datos. Puedes proceder con la solicitud de registro."
                        : "Se detectaron sellos con alta similitud. No es posible continuar con el registro. Verifica otro sello o consulta con el equipo jurídico."}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-4xl font-black ${similarity < 40 ? "text-emerald-600" : similarity < 70 ? "text-amber-600" : "text-red-600"}`}>
                      {similarity}%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Índice de similitud</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Visual comparison */}
            <Card>
              <CardHeader><CardTitle>Comparación Visual</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-3 text-center">Sello cargado</p>
                    {uploadedImage && (
                      <img src={uploadedImage} alt="Cargado" className="w-full h-56 object-contain rounded-xl border" />
                    )}
                    <p className="text-xs text-gray-400 text-center mt-2 truncate">{uploadedFileName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-3 text-center">
                      {isAvailable ? "Sellos más cercanos (baja similitud)" : "Sellos en conflicto detectados"}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {["photo-1599305445671-ac291c95aaa9", "photo-1614624532983-4ce03382d63d",
                        "photo-1635322966219-b75ed372eb01", "photo-1599305445671-ac291c95aaa9"].map((id, i) => (
                        <div key={i} className="relative">
                          <img src={`https://images.unsplash.com/${id}?w=150&h=150&fit=crop`}
                            alt={`Sello ${i + 1}`} className="w-full h-28 object-cover rounded-lg border" />
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded text-white text-[10px] font-bold"
                            style={{ background: isAvailable ? "#059669" : "#dc2626" }}>
                            {isAvailable
                              ? Math.max(3, similarity - i * 4) + "%"
                              : Math.max(60, similarity - i * 5) + "%"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action buttons — conditional on result */}
            <div className="flex flex-wrap gap-3 justify-center">
              <Button variant="outline" onClick={handleReset}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Verificar otro sello
              </Button>
              {isAvailable && (
                <Button className="bg-[#059669] hover:bg-[#047857]" onClick={() => setStep("request")}>
                  <FileText className="w-4 h-4 mr-2" />
                  Crear solicitud de registro
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* ── Request form ── */}
        {step === "request" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <Button variant="ghost" size="sm" onClick={() => setStep("results")}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Volver al resultado
            </Button>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User/company info — read only, taken from registration */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <User className="w-4 h-4 text-[#1B6FD4]" />
                    Datos del solicitante
                  </CardTitle>
                  <p className="text-xs text-gray-400 mt-0.5">Información tomada automáticamente de tu registro en el sistema.</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-xs text-gray-400 mb-0.5">Analista / Funcionario</p>
                      <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-xs text-gray-400 mb-0.5">Correo</p>
                      <p className="text-sm font-semibold text-gray-800">{user.email}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-xs text-gray-400 mb-0.5">Sello analizado</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{uploadedFileName}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                      <p className="text-xs text-emerald-600 mb-0.5">Similitud detectada</p>
                      <p className="text-sm font-bold text-emerald-700">{similarity}% — Disponible</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Seal details */}
              <Card>
                <CardHeader><CardTitle className="text-base">Información del Sello / Marca</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    {uploadedImage && (
                      <img src={uploadedImage} alt="Sello" className="w-16 h-16 object-contain rounded-lg border flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-400">Imagen cargada</p>
                      <p className="text-sm font-medium text-gray-700 truncate">{uploadedFileName}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="sealName">Nombre del sello / marca <span className="text-red-500">*</span></Label>
                      <Input id="sealName" placeholder="Nombre comercial del sello" value={sealName} onChange={(e) => setSealName(e.target.value)} required />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="niza">Clase NIZA <span className="text-red-500">*</span></Label>
                      <Select value={niZaClass} onValueChange={setNiZaClass} required>
                        <SelectTrigger id="niza"><SelectValue placeholder="Seleccionar clase" /></SelectTrigger>
                        <SelectContent>
                          {niZaClasses.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="desc">Descripción del sello</Label>
                      <Input id="desc" placeholder="Descripción visual y comercial..." value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Company documents */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Documentos de la Empresa</CardTitle>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Adjunta los documentos legales de la empresa solicitante. Los marcados con <span className="text-red-500">*</span> son obligatorios.
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {companyDocs.map((doc) => (
                    <div key={doc.id}
                      className="flex items-center gap-3 p-3 rounded-xl border transition-colors"
                      style={{ borderColor: docs[doc.id] ? "#D1FAE5" : "#E8EFF9", background: docs[doc.id] ? "#F0FDF4" : "#FAFCFF" }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: docs[doc.id] ? "#D1FAE5" : "#EEF4FF" }}>
                        {docs[doc.id]
                          ? <CheckCircle className="w-5 h-5 text-emerald-600" />
                          : <File className="w-5 h-5 text-[#1B6FD4]" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800">
                          {doc.label}{doc.required && <span className="text-red-500"> *</span>}
                        </p>
                        {docs[doc.id] && (
                          <p className="text-xs text-gray-400 truncate">{docs[doc.id]!.name} · {docs[doc.id]!.size}</p>
                        )}
                      </div>
                      {docs[doc.id] ? (
                        <button type="button" onClick={() => setDocs((p) => ({ ...p, [doc.id]: null }))}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <label className="cursor-pointer">
                          <input type="file" accept=".pdf,image/*" className="hidden"
                            onChange={(e) => handleDocUpload(doc.id, e)} />
                          <span className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#1B6FD4] text-white hover:bg-[#155db8] transition-colors cursor-pointer">
                            Adjuntar
                          </span>
                        </label>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex flex-wrap gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setStep("results")}>Cancelar</Button>
                <Button type="submit" disabled={submitting} className="bg-[#1B6FD4] hover:bg-[#155db8]">
                  {submitting
                    ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Enviando...</>
                    : <><FileText className="w-4 h-4 mr-2" />Enviar Solicitud</>}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* ── Success ── */}
        {step === "success" && (
          <div className="max-w-lg mx-auto">
            <Card>
              <CardContent className="p-10 text-center space-y-5">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">¡Solicitud Enviada!</h2>
                  <p className="text-gray-500 mt-2 text-sm">
                    La solicitud para <strong>"{sealName}"</strong> fue registrada exitosamente. El equipo jurídico la revisará y el cliente recibirá una notificación.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-700 text-left space-y-1">
                  <p><strong>Sello:</strong> {sealName}</p>
                  <p><strong>Clase NIZA:</strong> {niZaClass}</p>
                  <p><strong>Similitud detectada:</strong> {similarity}%</p>
                  <p><strong>Documentos adjuntos:</strong> {Object.values(docs).filter(Boolean).length}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={handleReset} variant="outline">Nueva validación</Button>
                  <Button className="bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate("/requests")}>
                    Ver solicitudes <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </WebLayout>
  );
}
