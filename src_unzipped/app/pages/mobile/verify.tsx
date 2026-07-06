import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../../components/mobile-layout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Progress } from "../../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import {
  Camera, ImageIcon, Loader2, CheckCircle, AlertCircle,
  File, Trash2, ArrowLeft, ArrowRight, FileText, User,
} from "lucide-react";
import { toast } from "sonner";

type Step = "capture" | "processing" | "result" | "request" | "success";
interface DocFile { name: string; size: string; }

const companyDocs = [
  { id: "poder",  label: "Carta de solicitud / Poder notarial", required: true },
  { id: "rut",    label: "RUT de la empresa",                   required: true },
  { id: "camara", label: "Cámara de comercio (máx. 30 días)",   required: true },
  { id: "cedula", label: "Cédula del representante legal",       required: true },
  { id: "extra",  label: "Documentos adicionales",              required: false },
];

const niZaClasses = [
  "Clase 1 – Productos químicos", "Clase 3 – Cosméticos",
  "Clase 9 – Aparatos científicos", "Clase 16 – Papel e impresos",
  "Clase 25 – Vestimenta", "Clase 35 – Publicidad",
  "Clase 41 – Educación", "Clase 42 – Tecnología",
];

function fmt(bytes: number) {
  return bytes < 1024 * 1024 ? (bytes / 1024).toFixed(0) + " KB" : (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function useCurrentUser() {
  try {
    const raw = localStorage.getItem("sellos_user");
    if (raw) return JSON.parse(raw) as { name: string; email: string; company: string };
  } catch {}
  return { name: "Cliente", email: "cliente@empresa.com", company: "Tech Solutions S.A.S" };
}

let mobileUploadCount = 0;
function nextSimilarity() {
  mobileUploadCount++;
  return mobileUploadCount % 2 === 1
    ? 75 + Math.floor(Math.random() * 20)
    : 5  + Math.floor(Math.random() * 25);
}

export function MobileVerify() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const [step, setStep] = useState<Step>("capture");
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState(0);
  const [mlStage, setMlStage] = useState("");
  const [similarity, setSimilarity] = useState(0);
  const galleryRef = useRef<HTMLInputElement>(null);

  const [sealName, setSealName] = useState("");
  const [niZaClass, setNiZaClass] = useState("");
  const [docs, setDocs] = useState<Record<string, DocFile | null>>(
    Object.fromEntries(companyDocs.map((d) => [d.id, null]))
  );
  const [submitting, setSubmitting] = useState(false);

  const stages = [
    "Preprocesando imagen...", "Extrayendo características...",
    "Comparando con BD...", "Calculando similitud...", "Generando reporte...",
  ];

  const processImage = (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Solo se aceptan imágenes"); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
      setFileName(file.name);
      setStep("processing");
      let p = 0, si = 0;
      setMlStage(stages[0]);
      const iv = setInterval(() => {
        p += 5; setProgress(p);
        const ns = Math.min(Math.floor(p / 20), stages.length - 1);
        if (ns !== si) { si = ns; setMlStage(stages[si]); }
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => { setSimilarity(nextSimilarity()); setStep("result"); }, 400);
        }
      }, 120);
    };
    reader.readAsDataURL(file);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (f) processImage(f);
  };

  const handleDocUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setDocs((p) => ({ ...p, [id]: { name: f.name, size: fmt(f.size) } }));
  };

  const reset = () => {
    setStep("capture"); setImage(null); setFileName(""); setProgress(0); setSimilarity(0);
    setSealName(""); setNiZaClass("");
    setDocs(Object.fromEntries(companyDocs.map((d) => [d.id, null])));
  };

  const isAvailable = similarity < 40;
  const docsOk = companyDocs.filter((d) => d.required).every((d) => docs[d.id] !== null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sealName) { toast.error("Ingresa el nombre del sello"); return; }
    if (!docsOk) { toast.error("Adjunta los documentos requeridos de la empresa"); return; }
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setStep("success"); }, 1800);
  };

  return (
    <MobileLayout title="Verificar Sello">
      <div className="p-4 space-y-4 pb-6">

        {/* ── Capture ── */}
        {step === "capture" && (
          <>
            <p className="text-sm text-gray-500">Búsqueda inteligente con Machine Learning</p>
            <div
              className="rounded-2xl border-2 border-dashed border-[#D5E0F0] bg-[#FAFCFF] p-8 text-center cursor-pointer"
              onClick={() => galleryRef.current?.click()}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center mb-3">
                <ImageIcon className="w-8 h-8 text-[#1B6FD4]" />
              </div>
              <p className="text-sm font-semibold text-gray-700">Toca para seleccionar imagen</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG · máx. 10 MB</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="file" accept="image/*" capture="environment" onChange={handleInput} className="hidden" id="cam" />
              <label htmlFor="cam" className="block">
                <Button className="w-full bg-[#1B6FD4] hover:bg-[#155db8]" asChild>
                  <span><Camera className="w-4 h-4 mr-2" />Cámara</span>
                </Button>
              </label>
              <input ref={galleryRef} type="file" accept="image/*" onChange={handleInput} className="hidden" id="gal" />
              <label htmlFor="gal" className="block">
                <Button variant="outline" className="w-full" asChild>
                  <span><ImageIcon className="w-4 h-4 mr-2" />Galería</span>
                </Button>
              </label>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-700">
              El sistema compara tu sello con la base de datos usando IA para detectar similitudes visuales.
            </div>
          </>
        )}

        {/* ── Processing ── */}
        {step === "processing" && (
          <div className="rounded-2xl border border-[#D5E0F0] bg-white p-6 space-y-5">
            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto">
                <Loader2 className="w-20 h-20 text-[#1B6FD4] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-[#1B6FD4]">{progress}%</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-gray-700 mt-3">Analizando con ML</p>
              <p className="text-xs text-gray-400 mt-1">{mlStage}</p>
            </div>
            <Progress value={progress} className="h-2.5 rounded-full" />
            {image && <img src={image} alt="Analizando" className="w-40 h-40 object-contain rounded-xl border mx-auto" />}
          </div>
        )}

        {/* ── Result ── */}
        {step === "result" && (
          <>
            {/* Result card */}
            <div className={`rounded-2xl p-5 border-2 ${isAvailable ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${isAvailable ? "bg-emerald-100" : "bg-red-100"}`}>
                  {isAvailable
                    ? <CheckCircle className="w-6 h-6 text-emerald-600" />
                    : <AlertCircle className="w-6 h-6 text-red-600" />}
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold text-base ${isAvailable ? "text-emerald-900" : "text-red-900"}`}>
                    {isAvailable ? "Sello Disponible" : "Posible Conflicto"}
                  </h3>
                  <p className={`text-xs mt-0.5 leading-snug ${isAvailable ? "text-emerald-700" : "text-red-700"}`}>
                    {isAvailable
                      ? "Sin coincidencias significativas. Puedes crear la solicitud de registro."
                      : "Alta similitud detectada. No es posible registrar este sello."}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-2xl font-black ${similarity < 40 ? "text-emerald-600" : similarity < 70 ? "text-amber-600" : "text-red-600"}`}>
                    {similarity}%
                  </p>
                  <p className="text-[10px] text-gray-400">similitud</p>
                </div>
              </div>
            </div>

            {image && (
              <div className="rounded-2xl border border-[#D5E0F0] bg-white p-4">
                <p className="text-xs font-semibold text-gray-500 mb-2">Imagen analizada</p>
                <img src={image} alt="Resultado" className="w-full h-48 object-contain rounded-xl border" />
              </div>
            )}

            {/* Buttons — conditional */}
            <div className="space-y-2.5">
              {isAvailable && (
                <Button className="w-full h-12 bg-[#059669] hover:bg-[#047857]" onClick={() => setStep("request")}>
                  <FileText className="w-4 h-4 mr-2" />
                  Crear solicitud de registro
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
              <Button variant="outline" className="w-full h-11" onClick={reset}>
                Verificar otro sello
              </Button>
            </div>
          </>
        )}

        {/* ── Request form ── */}
        {step === "request" && (
          <form onSubmit={submit} className="space-y-4">
            <button type="button" onClick={() => setStep("result")}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>

            {/* Solicitante + empresa — read only */}
            <div className="rounded-2xl border border-[#D5E0F0] bg-white p-4 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-[#1B6FD4]" />
                <p className="text-sm font-semibold text-gray-700">Datos del solicitante</p>
              </div>

              <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-[10px] text-gray-400 mb-0.5">Persona que realiza la solicitud</p>
                <p className="text-sm font-semibold text-gray-800">{user.name}</p>
              </div>

              <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-[10px] text-gray-400 mb-0.5">Empresa solicitante</p>
                <p className="text-sm font-semibold text-gray-800">{user.company}</p>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <p className="text-[10px] text-emerald-600 mb-0.5">Resultado del análisis</p>
                <p className="text-sm font-bold text-emerald-700">{similarity}% similitud — Disponible</p>
              </div>
            </div>

            {/* Nombre del sello */}
            <div className="rounded-2xl border border-[#D5E0F0] bg-white p-4 space-y-3">
              <p className="text-sm font-semibold text-gray-700">Sello a registrar</p>
              {image && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <img src={image} alt="Sello" className="w-12 h-12 object-contain rounded-lg border flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-gray-400">Imagen cargada</p>
                    <p className="text-xs font-medium text-gray-700 truncate">{fileName}</p>
                  </div>
                </div>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="mn">Nombre del sello / marca <span className="text-red-500">*</span></Label>
                <Input
                  id="mn"
                  placeholder="Nombre comercial del sello"
                  value={sealName}
                  onChange={(e) => setSealName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Documentos requeridos de la empresa */}
            <div className="rounded-2xl border border-[#D5E0F0] bg-white p-4 space-y-3">
              <div>
                <p className="text-sm font-semibold text-gray-700">Documentos de la empresa</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Los marcados con <span className="text-red-500">*</span> son obligatorios para tramitar la solicitud.
                </p>
              </div>
              {companyDocs.map((doc) => (
                <div key={doc.id}
                  className="flex items-center gap-3 p-3 rounded-xl border transition-colors"
                  style={{ borderColor: docs[doc.id] ? "#D1FAE5" : "#E8EFF9", background: docs[doc.id] ? "#F0FDF4" : "#FAFCFF" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: docs[doc.id] ? "#D1FAE5" : "#EEF4FF" }}>
                    {docs[doc.id]
                      ? <CheckCircle className="w-4 h-4 text-emerald-600" />
                      : <File className="w-4 h-4 text-[#1B6FD4]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 leading-snug">
                      {doc.label}{doc.required && <span className="text-red-500"> *</span>}
                    </p>
                    {docs[doc.id] && (
                      <p className="text-[10px] text-gray-400 truncate">{docs[doc.id]!.name}</p>
                    )}
                  </div>
                  {docs[doc.id] ? (
                    <button type="button" onClick={() => setDocs((p) => ({ ...p, [doc.id]: null }))}
                      className="p-1 rounded text-gray-400 hover:text-red-500">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <label className="cursor-pointer flex-shrink-0">
                      <input type="file" accept=".pdf,image/*" className="hidden"
                        onChange={(e) => handleDocUpload(doc.id, e)} />
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#1B6FD4] text-white">
                        Adjuntar
                      </span>
                    </label>
                  )}
                </div>
              ))}
            </div>

            <Button type="submit" disabled={submitting} className="w-full h-12 bg-[#1B6FD4] hover:bg-[#155db8]">
              {submitting
                ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Enviando...</>
                : <><FileText className="w-4 h-4 mr-2" />Enviar Solicitud</>}
            </Button>
          </form>
        )}

        {/* ── Success ── */}
        {step === "success" && (
          <div className="rounded-2xl border border-[#D5E0F0] bg-white p-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle className="w-9 h-9 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">¡Solicitud Enviada!</h2>
              <p className="text-sm text-gray-500 mt-2">
                Tu solicitud para <strong>"{sealName}"</strong> fue registrada. Recibirás una notificación cuando sea revisada.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-700 text-left space-y-1">
              <p><strong>Solicitante:</strong> {user.name}</p>
              <p><strong>Empresa:</strong> {user.company}</p>
              <p><strong>Sello:</strong> {sealName}</p>
              <p><strong>Similitud detectada:</strong> {similarity}%</p>
              <p><strong>Documentos adjuntos:</strong> {Object.values(docs).filter(Boolean).length}</p>
            </div>
            <div className="space-y-2">
              <Button className="w-full bg-[#1B6FD4] hover:bg-[#155db8]" onClick={() => navigate("/mobile/requests")}>
                Ver mis solicitudes <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="w-full" onClick={reset}>Nueva verificación</Button>
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}
