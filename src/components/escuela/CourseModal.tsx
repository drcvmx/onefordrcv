import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Sparkles, Heart, Users, Music, Gem, Sun, Calendar, MapPin,
  Gift, Percent, Moon, BookOpen, CheckCircle, Clock, Star, Zap, Package,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCourses, type Course, type CourseInclude } from "@/hooks/useCourses";
import { resolveImageUrl } from "@/lib/resolveImageUrl";

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseId: string | null;
}

const ICON_MAP: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  users: Users,
  music: Music,
  gem: Gem,
  sun: Sun,
  calendar: Calendar,
  "map-pin": MapPin,
  gift: Gift,
  percent: Percent,
  moon: Moon,
  "book-open": BookOpen,
  "check-circle": CheckCircle,
  clock: Clock,
  star: Star,
  zap: Zap,
  package: Package,
};

function getIcon(name: string, className: string) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}

/** Convert markdown-style bold and italic to JSX-safe html */
function renderMarkdown(text: string) {
  // Split by double newlines for paragraphs
  const paragraphs = text.split(/\n\n+/);
  return paragraphs.map((para, i) => {
    // Convert **bold**, _italic_, ~~strikethrough~~
    let html = para
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/_(.*?)_/g, "<em>$1</em>")
      .replace(/~~(.*?)~~/g, "<del>$1</del>")
      .replace(/\n/g, "<br />");
    return (
      <p
        key={i}
        className="text-muted-foreground text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

export default function CourseModal({ isOpen, onClose, courseId }: CourseModalProps) {
  const { data: courses = [] } = useCourses();
  const course = useMemo(
    () => courses.find((c) => c.id === courseId) ?? null,
    [courses, courseId]
  );

  if (!courseId || !course) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DynamicCourseContent course={course} />
      </DialogContent>
    </Dialog>
  );
}

function DynamicCourseContent({ course }: { course: Course }) {
  const defaultIdx = course.memberships.findIndex((m) => m.highlight) !== -1
    ? course.memberships.findIndex((m) => m.highlight)
    : 0;
  const [selectedIndex, setSelectedIndex] = useState(defaultIdx);

  const selectedCheckoutUrl =
    course.memberships[selectedIndex]?.checkoutUrl || course.defaultCheckoutUrl;

  // Extract a theme color from tagColor for icons (e.g. "bg-cyan-500/10 text-cyan-600" -> "text-cyan-500")
  const iconColorClass = useMemo(() => {
    const match = course.tagColor.match(/text-(\w+-\d+)/);
    return match ? `text-${match[1]}` : "text-primary";
  }, [course.tagColor]);

  return (
    <>
      <DialogHeader>
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 w-fit ${course.tagColor}`}>
          {course.tag}
        </span>
        <DialogTitle className="font-serif text-2xl sm:text-3xl text-foreground">
          {course.title}
        </DialogTitle>
        <p className="text-lg text-primary font-medium">{course.subtitle}</p>
      </DialogHeader>

      {/* Image + Description */}
      <div className="mt-4 space-y-6">
        {course.image && (
          <div className="w-full rounded-xl overflow-hidden">
            <img
              src={resolveImageUrl(course.image)}
              alt={course.title}
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>
        )}
        {course.description && (
          <div className="space-y-4">{renderMarkdown(course.description)}</div>
        )}
      </div>

      {/* Lo que incluye */}
      {course.includes.length > 0 && (
        <div className="mt-6">
          <h4 className="font-serif text-lg text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Lo que incluye
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {course.includes.map((item: CourseInclude, index: number) => (
              <div key={index} className="bg-card p-3 rounded-lg border border-border/50">
                <div className="flex items-center gap-2 mb-1">
                  {getIcon(item.icon, `w-4 h-4 ${iconColorClass}`)}
                  <h5 className="font-medium text-foreground text-sm">{item.title}</h5>
                </div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Membresías / Precios */}
      {course.memberships.length > 0 && (
        <div className="mt-6">
          <h4 className="font-serif text-lg text-foreground mb-4">Opciones de inscripción</h4>
          <div
            className={`grid gap-3 ${
              course.memberships.length > 3
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                : course.memberships.length === 3
                ? "grid-cols-1 sm:grid-cols-3"
                : course.memberships.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 max-w-sm"
            }`}
          >
            {course.memberships.map((membership, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`bg-card p-4 rounded-xl text-center border transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer ${
                  selectedIndex === index
                    ? "border-primary shadow-lg ring-2 ring-primary/50"
                    : "border-border/50"
                }`}
              >
                {membership.badge && (
                  <span className="inline-block px-2 py-0.5 bg-primary text-primary-foreground rounded-full text-xs font-medium mb-2">
                    {membership.badge}
                  </span>
                )}
                <p className="text-xs text-muted-foreground">{membership.name}</p>
                <p className="font-serif text-xl text-primary mt-1">{membership.price}</p>
                <p className="text-xs text-muted-foreground">{membership.period}</p>
                {membership.details && (
                  <ul className="mt-2 text-xs text-muted-foreground text-left space-y-1">
                    {membership.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-primary">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            ))}
          </div>
          {course.note && (
            <p className="text-xs text-muted-foreground italic mt-3">{course.note}</p>
          )}

          {/* Métodos de pago */}
          <div className="mt-6 rounded-2xl border border-border/50 bg-card p-5">
            <h5 className="font-serif text-base text-foreground">Métodos de pago</h5>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-muted/30 p-4">
                <p className="text-sm font-medium text-foreground">Tarjeta</p>
                <a
                  href="https://www.paypal.com/paypalme/onesomosuno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-primary underline-offset-4 hover:underline"
                >
                  https://www.paypal.com/paypalme/onesomosuno/
                </a>
              </div>
              <div className="rounded-xl bg-muted/30 p-4">
                <p className="text-sm font-medium text-foreground">Transferencia</p>
                <div className="mt-2 text-sm text-muted-foreground space-y-1">
                  <p><span className="font-medium text-foreground">Banco:</span> BBVA</p>
                  <p><span className="font-medium text-foreground">Nombre:</span> Claudia Mercedes Lechuga Perezanta</p>
                  <p><span className="font-medium text-foreground">Cuenta:</span> 1508103072</p>
                  <p><span className="font-medium text-foreground">CLABE:</span> 012180015081030727</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-6 pb-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        {/* WhatsApp button — shown when useWhatsapp is on */}
        {course.useWhatsapp && (
          <a
            href={`https://wa.me/525633306997?text=${encodeURIComponent(`Hola, me interesa el curso ${course.title}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] text-white rounded-full font-medium transition-colors hover:bg-[#1da851]"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.347 0-4.518-.809-6.243-2.163l-.436-.349-3.2 1.073 1.073-3.2-.349-.436A9.956 9.956 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
            Enviar WhatsApp
          </a>
        )}

        {/* Checkout button — always use brand purple */}
        {course.published && selectedCheckoutUrl && (
          <a
            href={selectedCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-medium transition-colors hover:bg-primary/90 shadow-md"
          >
            {course.ctaText}
          </a>
        )}

        {/* Fallback: no WhatsApp and not published */}
        {!course.useWhatsapp && !course.published && (
          <Link
            to={`/escuela/proximamente?course=${encodeURIComponent(course.id)}`}
            className="inline-block px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-medium transition-colors hover:bg-secondary/90"
          >
            Próximamente
          </Link>
        )}
      </div>
    </>
  );
}
