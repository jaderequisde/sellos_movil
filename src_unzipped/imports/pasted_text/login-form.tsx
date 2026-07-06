import { useState, useEffect, useRef } from "react";

function Button({ className = "", variant, children, ...props }: any) {
  const base =
    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 h-11 px-6";
  return (
    <button className={`${base} ${className}`} {...props}>
      {children}
    </button>
  );
}
function Input(props: any) {
  return <input {...props} />;
}
function Label({ children, ...props }: any) {
  return (
    <label {...props} className="text-[13px] font-medium tracking-wide">
      {children}
    </label>
  );
}

const StampIcon = (props: any) => (
  <svg viewBox="0 0 48 48" fill="none" {...props}>
    <circle cx="24" cy="20" r="13" stroke="currentColor" strokeWidth="2.5" />
    <path
      d="M24 11.5l1.9 4.2 4.6.5-3.4 3.2.9 4.6-4-2.3-4 2.3.9-4.6-3.4-3.2 4.6-.5L24 11.5z"
      fill="currentColor"
    />
    <path
      d="M13 32c1.8-2.2 4.2-3 6.2-1.4 1.7 1.4 2.9 1.4 4.8 0 1.9-1.4 3.1-1.4 4.8 0 2 1.6 4.4.8 6.2-1.4"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const MailIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 6.5l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LockIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 10.5V7.8a4 4 0 018 0v2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="15" r="1.6" fill="currentColor" />
  </svg>
);

const EyeIcon = ({ open, ...props }: any) =>
  open ? (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 3l18 18M10.6 5.3C11 5.27 11.5 5.25 12 5.25c6 0 9.5 6.75 9.5 6.75a16.8 16.8 0 01-3.3 4.1M6.2 6.9A16.7 16.7 0 002.5 12S6 18.75 12 18.75c1.6 0 3-.35 4.2-.93M9.9 9.9a3 3 0 004.2 4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

const ArrowRightIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DeviceIcon = ({ mode }: { mode: "web" | "mobile" }) =>
  mode === "web" ? (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
      <rect x="2.5" y="4.5" width="19" height="12" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 20.5h7M12 16.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 18.3h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<"web" | "mobile">("web");
  const [focused, setFocused] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    const stampTimer = setTimeout(() => setStamped(true), 550);
    return () => {
      clearTimeout(t);
      clearTimeout(stampTimer);
    };
  }, []);

  const handlePointerMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 4, y: py * -4 });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      console.log(mode === "web" ? "→ /dashboard" : "→ /mobile/home");
      setLoading(false);
    }, 1100);
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4"
      style={{
        background:
          "radial-gradient(ellipse 120% 80% at 50% -10%, #103B6E 0%, #061B3A 55%, #040F22 100%)",
      }}
      onMouseMove={handlePointerMove}
    >
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: 520,
          height: 520,
          left: "8%",
          top: "8%",
          background:
            "radial-gradient(circle, rgba(27,111,212,0.35) 0%, rgba(27,111,212,0) 70%)",
          filter: "blur(10px)",
          animation: "orbFloat1 16s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: 460,
          height: 460,
          right: "6%",
          bottom: "4%",
          background:
            "radial-gradient(circle, rgba(242,181,68,0.18) 0%, rgba(242,181,68,0) 70%)",
          filter: "blur(10px)",
          animation: "orbFloat2 19s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: 320,
          height: 320,
          right: "20%",
          top: "12%",
          background:
            "radial-gradient(circle, rgba(123,178,245,0.22) 0%, rgba(123,178,245,0) 70%)",
          filter: "blur(8px)",
          animation: "orbFloat3 13s ease-in-out infinite",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <style>{`
        @keyframes orbFloat1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-40px) scale(1.08); } }
        @keyframes orbFloat2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-35px,30px) scale(1.1); } }
        @keyframes orbFloat3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(20px,25px) scale(0.94); } }
        @keyframes stampDown {
          0% { transform: scale(2.2) rotate(-14deg); opacity: 0; }
          55% { transform: scale(0.92) rotate(3deg); opacity: 1; }
          75% { transform: scale(1.05) rotate(-1deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes ringPulse {
          0% { transform: scale(0.6); opacity: 0; }
          40% { opacity: 0.55; }
          100% { transform: scale(2.1); opacity: 0; }
        }
        @keyframes cardRise {
          0% { transform: translateY(28px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes fieldIn {
          0% { transform: translateY(10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-120%) skewX(-15deg); }
          100% { transform: translateX(220%) skewX(-15deg); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .stamp-icon { animation: stampDown 0.85s cubic-bezier(.2,.9,.25,1.1) both; }
        .stamp-ring { animation: ringPulse 1.6s ease-out 0.7s 1; }
        .glass-card { animation: cardRise 0.7s cubic-bezier(.2,.8,.2,1) both; }
        .field-1 { animation: fieldIn 0.5s ease-out 0.35s both; }
        .field-2 { animation: fieldIn 0.5s ease-out 0.45s both; }
        .field-3 { animation: fieldIn 0.5s ease-out 0.55s both; }
        .field-4 { animation: fieldIn 0.5s ease-out 0.65s both; }
        .glass-input {
          width: 100%;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px;
          padding: 11px 14px 11px 42px;
          color: #F4F8FF;
          font-size: 14.5px;
          outline: none;
          transition: border-color .25s ease, background .25s ease, box-shadow .25s ease;
        }
        .glass-input::placeholder { color: rgba(225,234,250,0.38); }
        .glass-input:focus {
          background: rgba(255,255,255,0.09);
          border-color: rgba(242,181,68,0.55);
          box-shadow: 0 0 0 4px rgba(242,181,68,0.12);
        }
        .seg-btn { position: relative; z-index: 1; }
        .shine::after {
          content: "";
          position: absolute;
          top: 0; left: 0;
          width: 60px; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.45), transparent);
          animation: shimmer 2.8s ease-in-out infinite;
        }
      `}</style>

      <div
        ref={cardRef}
        className="glass-card relative w-full max-w-md"
        style={{
          transform: mounted
            ? `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
            : undefined,
          transition: "transform 0.25s ease-out",
        }}
      >
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "rgba(15,32,58,0.45)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
            }}
          />

          <div className="px-8 pt-10 pb-8">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="relative mb-5 flex items-center justify-center" style={{ width: 76, height: 76 }}>
                {stamped && (
                  <span
                    className="stamp-ring absolute inset-0 rounded-full"
                    style={{ border: "2px solid #F2B544" }}
                  />
                )}
                <div
                  className="stamp-icon relative flex items-center justify-center rounded-full"
                  style={{
                    width: 68,
                    height: 68,
                    background:
                      "linear-gradient(155deg, #1B6FD4 0%, #0A4B8F 65%, #07335f 100%)",
                    border: "1px solid rgba(255,255,255,0.25)",
                    boxShadow:
                      "0 6px 22px rgba(10,75,143,0.55), inset 0 1px 1px rgba(255,255,255,0.3)",
                  }}
                >
                  <StampIcon className="text-[#F2B544]" width={36} height={36} />
                </div>
              </div>
              <h1
                className="text-[26px] font-semibold tracking-tight text-white"
                style={{ letterSpacing: "-0.02em" }}
              >
                Sistema Sellos
              </h1>
              <p className="mt-1.5 text-[13px] font-medium" style={{ color: "rgba(180,205,240,0.75)", letterSpacing: "0.04em" }}>
                HEYDY CODE ACADEMY SAS
              </p>
            </div>

            <div
              className="field-1 relative grid grid-cols-2 p-1 rounded-xl mb-7"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div
                className="absolute top-1 bottom-1 rounded-lg transition-transform duration-300 ease-out"
                style={{
                  width: "calc(50% - 4px)",
                  left: 4,
                  background: "linear-gradient(135deg, #1B6FD4, #0A4B8F)",
                  transform: mode === "mobile" ? "translateX(100%)" : "translateX(0)",
                  boxShadow: "0 2px 10px rgba(27,111,212,0.45)",
                }}
              />
              <button
                type="button"
                onClick={() => setMode("web")}
                className="seg-btn flex items-center justify-center gap-1.5 py-2 text-[13px] font-medium rounded-lg transition-colors duration-300"
                style={{ color: mode === "web" ? "#fff" : "rgba(200,215,235,0.6)" }}
              >
                <DeviceIcon mode="web" /> Plataforma web
              </button>
              <button
                type="button"
                onClick={() => setMode("mobile")}
                className="seg-btn flex items-center justify-center gap-1.5 py-2 text-[13px] font-medium rounded-lg transition-colors duration-300"
                style={{ color: mode === "mobile" ? "#fff" : "rgba(200,215,235,0.6)" }}
              >
                <DeviceIcon mode="mobile" /> Versión móvil
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="field-2 space-y-1.5">
                <Label htmlFor="email" style={{ color: "rgba(210,224,245,0.85)" }}>
                  Correo electrónico
                </Label>
                <div className="relative">
                  <MailIcon
                    width={17}
                    height={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: focused === "email" ? "#F2B544" : "rgba(200,215,235,0.45)" }}
                  />
                  <Input
                    id="email"
                    type="email"
                    placeholder="usuario@heydycode.com"
                    value={email}
                    onChange={(e: any) => setEmail(e.target.value)}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className="glass-input"
                    required
                  />
                </div>
              </div>

              <div className="field-3 space-y-1.5">
                <Label htmlFor="password" style={{ color: "rgba(210,224,245,0.85)" }}>
                  Contraseña
                </Label>
                <div className="relative">
                  <LockIcon
                    width={17}
                    height={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: focused === "password" ? "#F2B544" : "rgba(200,215,235,0.45)" }}
                  />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e: any) => setPassword(e.target.value)}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused(null)}
                    className="glass-input"
                    style={{ paddingRight: 42 }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: "rgba(200,215,235,0.55)" }}
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    <EyeIcon open={showPassword} width={17} height={17} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end pt-0.5">
                
                  href="#"
                  className="text-[13px] font-medium transition-colors hover:text-[#F2B544]"
                  style={{ color: "rgba(180,205,240,0.7)" }}
                >
                  ¿Olvidó su contraseña?
                </a>
              </div>

              <div className="field-4 pt-1">
                <Button
                  type="submit"
                  disabled={loading}
                  className="shine relative w-full overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, #1B6FD4 0%, #0A4B8F 100%)",
                    color: "#fff",
                    boxShadow: "0 4px 18px rgba(10,75,143,0.5)",
                  }}
                  onMouseEnter={(e: any) => (e.currentTarget.style.transform = "translateY(-1px)")}
                  onMouseLeave={(e: any) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  {loading ? (
                    <span
                      className="inline-block rounded-full"
                      style={{
                        width: 18,
                        height: 18,
                        border: "2px solid rgba(255,255,255,0.35)",
                        borderTopColor: "#fff",
                        animation: "spin 0.7s linear infinite",
                      }}
                    />
                  ) : (
                    <span className="flex items-center gap-2">
                      Acceder a la plataforma
                      <ArrowRightIcon width={16} height={16} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </Button>
              </div>
            </form>

            <div
              className="mt-6 flex items-start gap-2.5 rounded-xl px-4 py-3"
              style={{
                background: "rgba(242,181,68,0.08)",
                border: "1px solid rgba(242,181,68,0.18)",
              }}
            >
              <span
                className="mt-0.5 flex-shrink-0 rounded-full flex items-center justify-center"
                style={{ width: 16, height: 16, background: "rgba(242,181,68,0.25)" }}
              >
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#F2B544" }} />
              </span>
              <p className="text-[12.5px] leading-relaxed" style={{ color: "rgba(225,210,175,0.85)" }}>
                <span className="font-medium" style={{ color: "#F2C66B" }}>Sistema de demostración.</span>{" "}
                Inicia sesión para explorar la plataforma web (administradores) o cambia a la versión móvil para ver la experiencia del cliente final.
              </p>
            </div>
          </div>
        </div>

        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "78%",
            height: 24,
            background: "radial-gradient(ellipse, rgba(27,111,212,0.35), transparent 70%)",
            filter: "blur(8px)",
          }}
        />
      </div>
    </div>
  );
}