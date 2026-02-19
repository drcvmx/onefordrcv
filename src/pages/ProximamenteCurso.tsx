import { Link, useSearchParams } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";

export default function ProximamenteCurso() {
  const [params] = useSearchParams();
  const courseId = params.get("course");

  return (
    <Layout>
      <SEO
        title="Curso Próximamente · Escuela ONE"
        description="Este curso estará disponible muy pronto. Déjanos tus datos o vuelve a revisar en unos días."
        url="/escuela/proximamente"
      />

      <main className="section-padding">
        <div className="container mx-auto max-w-2xl text-center">
          <h1 className="font-serif text-4xl text-foreground">Próximamente</h1>
          <p className="mt-4 text-muted-foreground">
            Este curso todavía no está publicado. Muy pronto abriremos inscripciones.
          </p>
          {courseId ? (
            <p className="mt-2 text-xs text-muted-foreground">ID: {courseId}</p>
          ) : null}

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/escuela"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              Volver a Escuela
            </Link>
            <a
              href="https://onesomosuno.teachable.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors"
            >
              Conocer la plataforma
            </a>
          </div>
        </div>
      </main>
    </Layout>
  );
}
