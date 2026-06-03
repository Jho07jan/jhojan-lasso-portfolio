"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Clapperboard,
  Download,
  Layers3,
  Loader2,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Send,
  Sparkles,
  UserRound
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

const skills = [
  {
    title: "Diseño",
    icon: Palette,
    items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva"],
    tone: "from-cyan/20 to-white/5"
  },
  {
    title: "Web",
    icon: MonitorSmartphone,
    items: ["HTML", "CSS", "WordPress", "Landing Pages"],
    tone: "from-lime/20 to-white/5"
  },
  {
    title: "Multimedia",
    icon: Clapperboard,
    items: ["Edición de Video", "Creación de Contenido", "Motion Graphics"],
    tone: "from-coral/20 to-white/5"
  },
  {
    title: "Herramientas IA",
    icon: Bot,
    items: ["ChatGPT", "Claude", "Nano Banana", "Leonardo AI", "Adobe Firefly"],
    tone: "from-gold/20 to-white/5"
  }
];

const projects = [
  {
    title: "Huellitas App - UX/UI",
    description: "Diseño e interfaz interactiva para una aplicación móvil de adopción y cuidado de mascotas. Enfocado en la facilidad de uso, flujos limpios y experiencia del usuario.",
    objectives: ["Diseño UX/UI", "Prototipo Interactivo", "Aplicación Móvil", "Huellas UX"],
    tools: ["Figma"],
    image: "/projects/mejor.png",
    link: "https://www.figma.com/design/f5GMMNailWuI04A6leZ3EX/Jhojan-Lasso---Huellitas?node-id=0-1&t=svrqTCDf60KL8pYy-1"
  },
  {
    title: "Chill Vibes FM",
    description: "Diseño de póster e identidad visual para la estación de radio 'Chill Vibe's FM'. Un proyecto universitario enfocado en música Pop & R&B.",
    objectives: ["Póster Promocional", "Identidad Visual", "Pop & R&B", "Trabajo Universitario"],
    tools: ["Canva"],
    image: "/projects/chill-vibes-v1.png"
  },
  {
    title: "Campaña Jean Paul Gaultier",
    description: "Concepto visual y mockups de producto para el perfume 'Le Beau' de Jean Paul Gaultier, con un entorno de atardecer costero generado mediante Inteligencia Artificial.",
    objectives: ["Dirección de Arte", "Generación de Entornos", "Diseño Publicitario", "IA Generativa"],
    tools: ["ChatGPT", "Nano Banana"],
    image: "/projects/jean-paul-gaultier-v1.png"
  },
  {
    title: "Campaña Samy Cosmetics",
    description: "Diseño publicitario y retoque digital para el labial hidratante Samy, combinando fotografía de producto y composición asistida por IA.",
    objectives: ["Composición Visual", "Diseño Editorial", "Fotografía de Producto", "IA Generativa"],
    tools: ["ChatGPT", "Nano Banana"],
    image: "/projects/samy-cosmetics-v1.png"
  },
  {
    title: "Campaña Hatsu Soda",
    description: "Composición gráfica y dirección de arte para Hatsu Soda, integrando efectos de salpicaduras generados por IA y retoque tipográfico.",
    objectives: ["Dirección Creativa", "Efectos Fluidos", "Fotografía de Producto", "IA Generativa"],
    tools: ["ChatGPT", "Nano Banana"],
    image: "/projects/hatsu-soda-v1.png"
  }
];





function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      className="mb-10 max-w-3xl"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      transition={{ duration: 0.65 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-cyan">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-white/68 sm:text-lg">{description}</p>
    </motion.div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/75">
      {children}
    </span>
  );
}

// ==========================================
// CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES
// ==========================================
// Edita estos valores para personalizar los enlaces de contacto en tu portafolio:
const CONTACT_CONFIG = {
  email: "jhojanlass07@gmail.com", // Tu correo real
  linkedin: "https://www.linkedin.com/in/jhojan-lasso-100b86236", // Tu LinkedIn real
  behance: "", // Se deja vacío ya que no tienes perfil de Behance
  cvUrl: "/projects/Hoja de Vida Jhojan Lasso.pdf", // Ruta de tu CV en la carpeta public
  whatsapp: "https://wa.me/573155491167", // WhatsApp con código de país Colombia (+57)
};

export default function Home() {
  // Estados para el formulario de contacto
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Limpiar error al escribir
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const tempErrors: typeof errors = {};
    if (!form.name.trim()) {
      tempErrors.name = "El nombre es requerido.";
    } else if (form.name.trim().length < 2) {
      tempErrors.name = "El nombre debe tener al menos 2 caracteres.";
    }

    if (!form.email.trim()) {
      tempErrors.email = "El correo es requerido.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      tempErrors.email = "El formato de correo no es válido.";
    }

    if (!form.message.trim()) {
      tempErrors.message = "El mensaje es requerido.";
    } else if (form.message.trim().length < 10) {
      tempErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Simulación premium de envío de formulario (1.5 segundos)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink text-white">
      <div className="fixed inset-0 -z-10 bg-noise-gradient" />
      <div className="fixed left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan/10 blur-3xl" />

      <div className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-sm">
        <nav className="section-shell flex h-16 items-center justify-between">
          <a href="#hero" className="focus-ring rounded text-sm font-semibold tracking-[0.28em] text-white">
            JL
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/68 md:flex">
            {[
              { label: "Sobre Mí", id: "about" },
              { label: "Habilidades", id: "skills" },
              { label: "Proyectos", id: "projects" },
              { label: "Contacto", id: "contact" }
            ].map((item) => (
              <a key={item.label} className="focus-ring rounded transition hover:text-white" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan/50 hover:bg-cyan/10"
          >
            <Mail size={16} aria-hidden="true" />
            Contacto
          </a>
        </nav>
      </div>

      <section id="hero" className="section-shell flex min-h-screen items-center pb-20 pt-28">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-4 py-2 text-sm font-semibold text-cyan"
            >
              <Sparkles size={16} aria-hidden="true" />
              Portafolio 2026
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              Jhojan Lasso
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-xl font-medium text-white/84 sm:text-2xl">
              Productor Multimedia | Desarrollador Web | Diseñador UX/UI
            </motion.p>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
              Creo experiencias digitales a través de diseño, producción multimedia, narrativa visual y tecnologías emergentes.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:bg-cyan"
              >
                Ver Proyectos
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/16 bg-white/8 px-6 py-3 font-semibold text-white transition hover:border-coral/50 hover:bg-coral/10"
              >
                Contáctame
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto aspect-[4/5] w-full max-w-[520px]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <motion.div
              className="absolute -right-4 top-12 z-10 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-glow backdrop-blur"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Diseño UX/UI + Multimedia
            </motion.div>
            <motion.div
              className="absolute -left-4 bottom-20 z-10 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-coral backdrop-blur"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Narrativa Visual
            </motion.div>
            <div className="glass-panel relative h-full overflow-hidden rounded-[28px] p-4">
              <Image
                src="/projects/foto.jpeg"
                alt="Retrato abstracto premium de Jhojan Lasso para portafolio"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 520px, 90vw"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/14 bg-ink/48 p-5 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/58">Creative profile</p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {["Design", "Video", "Web"].map((item) => (
                    <div key={item} className="rounded-xl bg-white/8 px-3 py-3 text-sm font-semibold">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-shell py-24">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <SectionTitle
            eyebrow="Sobre Mí"
            title="Un creativo junior con perspectiva visual clara."
            description="Estudiante de Producción Multimedia apasionado por diseño digital, UX/UI, experiencias web, creación de contenido y tecnologías creativas. Mi trabajo combina comunicación visual, resolución de problemas y pensamiento centrado en el usuario."
          />
          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {[
              ["1", "Año estudiando multimedia y más de 2 años con experiencia en diseño web, desarrollo e IA"],
              ["UX/UI", "Interés en interfaces digitales usables y claras"],
              ["Diseño Web", "Landing pages, portafolios y experiencias responsivas"],
              ["Creatividad con IA", "Explorando ideación y producción asistidas por IA"]
            ].map(([value, label]) => (
              <motion.div key={value} variants={fadeUp} className="glass-panel rounded-2xl p-6">
                <p className="text-3xl font-semibold text-white">{value}</p>
                <p className="mt-3 leading-7 text-white/64">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="skills" className="section-shell py-24">
        <SectionTitle
          eyebrow="Habilidades"
          title="Producción creativa en diseño, web, video y herramientas de IA."
          description="Un toolkit práctico para construir sistemas visuales fuertes, interfaces claras y piezas multimedia con workflows modernos."
        />
        <motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.article
                key={skill.title}
                variants={fadeUp}
                className={`glass-panel rounded-2xl bg-gradient-to-br ${skill.tone} p-6`}
              >
                <Icon className="mb-8 text-cyan" size={30} aria-hidden="true" />
                <h3 className="text-2xl font-semibold">{skill.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      <section id="projects" className="section-shell py-24">
        <SectionTitle
          eyebrow="Proyectos Destacados"
          title="Historias de proyectos construidas para escaneo rápido."
          description="Cada tarjeta destaca el objetivo, dirección creativa y valor de producción detrás del trabajo."
        />
        <motion.div
          className="grid gap-6 lg:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger}
        >
          {projects.map((project) => (
            <motion.article key={project.title} variants={fadeUp} className="glass-panel group overflow-hidden rounded-2xl">
              {project.link ? (
                <a 
                  href={project.link} 
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Ver proyecto ${project.title}`}
                  className="relative block aspect-[16/10] overflow-hidden focus-ring"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} mockup`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 560px, 95vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 hover:opacity-100">
                    <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur border border-white/20">
                      Ver en Figma
                    </span>
                  </div>
                </a>
              ) : (
                <a 
                  href={project.image} 
                  download
                  title={`Descargar ${project.title}`}
                  className="relative block aspect-[16/10] overflow-hidden focus-ring"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} visual placeholder`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 560px, 95vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 hover:opacity-100">
                    <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur border border-white/20">
                      Descargar Imagen
                    </span>
                  </div>
                </a>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{project.title}</h3>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Ver proyecto ${project.title}`}
                      className="shrink-0 text-white/45 transition hover:text-cyan focus-ring rounded"
                    >
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={project.image}
                      download
                      title={`Descargar ${project.title}`}
                      className="shrink-0 text-white/45 transition hover:text-cyan focus-ring rounded"
                    >
                      <Download size={20} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-3 leading-7 text-white/66">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.objectives.map((objective) => (
                    <Chip key={objective}>{objective}</Chip>
                  ))}
                </div>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
                  Tools: {project.tools.join(" / ")}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>





      <section id="contact" className="section-shell py-24">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Contacto"
            title="Disponible para pasantías, roles creativos junior y proyectos freelance."
            description="Si tienes alguna propuesta de proyecto, duda o quieres que colaboremos, puedes escribirme directamente por correo o a través del formulario."
          />
          <motion.div
            className="glass-panel rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="relative mb-6">
                  <div className="absolute inset-0 animate-ping rounded-full bg-cyan/20 blur-sm" />
                  <div className="relative rounded-full bg-cyan/10 p-4 text-cyan border border-cyan/30">
                    <CheckCircle2 size={36} />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white">¡Mensaje enviado con éxito!</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-white/68">
                  Gracias por escribir. Tu mensaje ha sido simulado correctamente y Jhojan se pondrá en contacto pronto.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="focus-ring mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/8 px-6 py-3 font-semibold text-white transition hover:bg-white/14"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4" aria-label="Formulario de contacto">
                <label className="grid gap-2 text-sm font-medium text-white/72">
                  Nombre
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className={`focus-ring rounded-xl border bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/35 transition-colors ${
                      errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/12 focus:border-cyan/50"
                    }`}
                    placeholder="Tu nombre"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-400 font-medium mt-0.5">{errors.name}</span>
                  )}
                </label>
                <label className="grid gap-2 text-sm font-medium text-white/72">
                  Correo
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className={`focus-ring rounded-xl border bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/35 transition-colors ${
                      errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/12 focus:border-cyan/50"
                    }`}
                    placeholder="tu@correo.com"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-400 font-medium mt-0.5">{errors.email}</span>
                  )}
                </label>
                <label className="grid gap-2 text-sm font-medium text-white/72">
                  Mensaje
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    disabled={status === "submitting"}
                    className={`focus-ring min-h-32 rounded-xl border bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/35 transition-colors ${
                      errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/12 focus:border-cyan/50"
                    }`}
                    placeholder="Cuéntame sobre la oportunidad o proyecto."
                  />
                  {errors.message && (
                    <span className="text-xs text-red-400 font-medium mt-0.5">{errors.message}</span>
                  )}
                </label>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 font-semibold text-ink transition hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="animate-spin" size={18} aria-hidden="true" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={18} aria-hidden="true" />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            )}
            <div className="mt-7 grid gap-3 text-sm text-white/66 sm:grid-cols-2">
              {CONTACT_CONFIG.email && (
                <a
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 p-3 transition hover:border-cyan/50 hover:text-white"
                  href={`mailto:${CONTACT_CONFIG.email}`}
                >
                  <Mail size={17} aria-hidden="true" />
                  {CONTACT_CONFIG.email}
                </a>
              )}
              {CONTACT_CONFIG.linkedin && (
                <a
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 p-3 transition hover:border-cyan/50 hover:text-white"
                  href={CONTACT_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn - Perfil profesional"
                >
                  <BriefcaseBusiness size={17} aria-hidden="true" />
                  LinkedIn
                </a>
              )}
              {CONTACT_CONFIG.behance && (
                <a
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 p-3 transition hover:border-cyan/50 hover:text-white"
                  href={CONTACT_CONFIG.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance - Portafolio creativo"
                >
                  <Layers3 size={17} aria-hidden="true" />
                  Behance
                </a>
              )}
              {CONTACT_CONFIG.cvUrl && (
                <a
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 p-3 transition hover:border-cyan/50 hover:text-white"
                  href={CONTACT_CONFIG.cvUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Descargar CV"
                >
                  <Download size={17} aria-hidden="true" />
                  Descargar CV
                </a>
              )}
              {CONTACT_CONFIG.whatsapp && (
                <a
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 p-3 transition hover:border-[#25D366]/50 hover:text-[#25D366]"
                  href={CONTACT_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contactar por WhatsApp"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="section-shell flex flex-col justify-between gap-4 text-sm text-white/52 sm:flex-row">
          <p>© 2026 Jhojan Lasso. Productor Multimedia y Desarrollador Web / UX/UI.</p>
          <a className="focus-ring inline-flex items-center gap-2 rounded transition hover:text-white" href="#hero">
            <UserRound size={16} aria-hidden="true" />
            Volver al inicio
          </a>
        </div>
      </footer>
    </main>
  );
}
