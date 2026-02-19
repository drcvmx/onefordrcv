import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Mail } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SEO from "@/components/seo/SEO";
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/SchemaOrg";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { getGuideBySlug, getRelatedGuides, getAdjacentGuides, guides } from "@/data/guides";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function GuiaAngelicalDetalle() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const guide = getGuideBySlug(slug || "");

  if (!guide) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-3xl text-foreground mb-4">
              Guía no encontrada
            </h1>
            <Button onClick={() => navigate("/guia-angelical")}>
              Volver a las guías
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const relatedGuides = getRelatedGuides(guide.id);
  const { prev, next } = getAdjacentGuides(guide.id);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "¡Suscripción exitosa!",
      description: "Recibirás nuestras guías angelicales en tu correo.",
    });
    setEmail("");
  };

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content.split("\n").map((line, index) => {
      // Headers
      if (line.startsWith("### ")) {
        return (
          <h3 key={index} className="font-serif text-xl text-foreground mt-8 mb-4">
            {line.replace("### ", "")}
          </h3>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2 key={index} className="font-serif text-2xl text-foreground mt-10 mb-6">
            {line.replace("## ", "")}
          </h2>
        );
      }

      // Blockquotes
      if (line.startsWith("> ")) {
        return (
          <blockquote
            key={index}
            className="border-l-4 border-accent pl-6 py-2 my-6 italic text-muted-foreground bg-accent/5 rounded-r-lg"
          >
            {line.replace("> ", "")}
          </blockquote>
        );
      }

      // Lists
      if (line.startsWith("- ")) {
        return (
          <li key={index} className="text-muted-foreground ml-4 my-1">
            {renderInlineFormatting(line.replace("- ", ""))}
          </li>
        );
      }
      if (line.match(/^\d+\. /)) {
        return (
          <li key={index} className="text-muted-foreground ml-4 my-1 list-decimal">
            {renderInlineFormatting(line.replace(/^\d+\. /, ""))}
          </li>
        );
      }

      // Tables (simplified)
      if (line.startsWith("|")) {
        const cells = line.split("|").filter((c) => c.trim());
        if (line.includes("---")) return null;
        const isHeader = index > 0 && content.split("\n")[index - 1]?.includes("---") === false 
          && content.split("\n")[index + 1]?.includes("---");
        return (
          <tr key={index} className={isHeader ? "bg-muted/50" : ""}>
            {cells.map((cell, i) => (
              <td key={i} className="border border-border px-4 py-2 text-sm text-muted-foreground">
                {cell.trim()}
              </td>
            ))}
          </tr>
        );
      }

      // Italic text at end
      if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) {
        return (
          <p key={index} className="text-accent italic mt-6">
            {line.replace(/^\*|\*$/g, "")}
          </p>
        );
      }

      // Regular paragraphs
      if (line.trim()) {
        return (
          <p key={index} className="text-muted-foreground leading-relaxed my-4">
            {renderInlineFormatting(line)}
          </p>
        );
      }

      return null;
    });
  };

  const renderInlineFormatting = (text: string) => {
    // Bold text
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-foreground font-semibold">
            {part.replace(/\*\*/g, "")}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <Layout>
      <SEO
        title={guide.title}
        description={guide.excerpt}
        keywords={`${guide.title.toLowerCase()}, guía angelical, espiritualidad, meditación`}
        url={`/guia-angelical/${guide.slug}`}
        type="article"
        image={guide.image}
        publishedTime={guide.date}
      />
      <ArticleSchema
        headline={guide.title}
        description={guide.excerpt}
        image={guide.image}
        datePublished={guide.date}
        url={`/guia-angelical/${guide.slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Guía Angelical", url: "/guia-angelical" },
          { name: guide.title, url: `/guia-angelical/${guide.slug}` },
        ]}
      />
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <img
            src={guide.image}
            alt={guide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/guia-angelical"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-6"
            >
              <ArrowLeft size={18} />
              Volver a guías
            </Link>
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <Calendar size={16} />
              <span>{guide.date}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground max-w-3xl">
              {guide.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="prose prose-lg max-w-none">
                {renderContent(guide.content)}
              </div>

              {/* Prev/Next Navigation */}
              <div className="mt-16 pt-8 border-t border-border">
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  {prev ? (
                    <Link
                      to={`/guia-angelical/${prev.slug}`}
                      className="flex items-center gap-3 p-4 rounded-xl bg-card hover:bg-muted/50 transition-colors group flex-1"
                    >
                      <ArrowLeft
                        size={20}
                        className="text-muted-foreground group-hover:text-accent transition-colors"
                      />
                      <div>
                        <span className="text-sm text-muted-foreground">Anterior</span>
                        <p className="text-foreground font-medium line-clamp-1">
                          {prev.title}
                        </p>
                      </div>
                    </Link>
                  ) : (
                    <div className="flex-1" />
                  )}
                  {next ? (
                    <Link
                      to={`/guia-angelical/${next.slug}`}
                      className="flex items-center justify-end gap-3 p-4 rounded-xl bg-card hover:bg-muted/50 transition-colors group flex-1 text-right"
                    >
                      <div>
                        <span className="text-sm text-muted-foreground">Siguiente</span>
                        <p className="text-foreground font-medium line-clamp-1">
                          {next.title}
                        </p>
                      </div>
                      <ArrowRight
                        size={20}
                        className="text-muted-foreground group-hover:text-accent transition-colors"
                      />
                    </Link>
                  ) : (
                    <div className="flex-1" />
                  )}
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Related Guides */}
              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <h3 className="font-serif text-xl text-foreground mb-6">
                  Otras Guías Relacionadas
                </h3>
                <div className="space-y-4">
                  {relatedGuides.map((related) => (
                    <Link
                      key={related.id}
                      to={`/guia-angelical/${related.slug}`}
                      className="flex gap-4 group"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <OptimizedImage
                          src={related.image}
                          alt={related.title}
                          aspectRatio="aspect-[5/4]"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-foreground font-medium text-sm line-clamp-2 group-hover:text-accent transition-colors">
                          {related.title}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {related.date}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-lg text-foreground">
                    Recibe guías en tu email
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Suscríbete para recibir mensajes de luz directamente en tu correo.
                </p>
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-background/80"
                  />
                  <Button type="submit" className="w-full">
                    Suscribirme
                  </Button>
                </form>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}
