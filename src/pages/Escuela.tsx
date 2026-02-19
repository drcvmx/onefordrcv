import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { CourseSchema } from "@/components/seo/SchemaOrg";
import SectionTitle from "@/components/ui/SectionTitle";
import CourseModal from "@/components/escuela/CourseModal";
import escuelaHero from "@/assets/meditation-space.jpg";
import claudiaImage from "@/assets/claudia-founder.jpg";
import jorgeImage from "@/assets/jorge-founder.jpg";
import { useCourses } from "@/hooks/useCourses";



export default function Escuela() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const { data: courses = [] } = useCourses();

  const publishedCourses = courses.filter(c => c.published);
  const upcomingCourses = courses.filter(c => !c.published);

  const handleCourseClick = (courseId: string) => {
    setSelectedCourse(courseId);
  };
  return <Layout>
      <SEO title="Escuela ONE · Academia Cristalina" description="Certificaciones en cristaloterapia, talleres online y presenciales, retiros de sanación. Formación espiritual con Claudia y Jorge." keywords="curso cristaloterapia, certificación cristales, talleres espirituales, retiro sanación, formación holística" url="/escuela" />
      <CourseSchema name="Certificación en Cristaloterapia" description="Programa completo de formación profesional en el uso terapéutico de cristales. 6 meses de formación con certificado." duration="P6M" />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={escuelaHero} alt="Escuela ONE" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-purple-dark/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary-foreground">
            Escuela ONE · Academia Cristalina
          </motion.h1>
        </div>
        
        {/* Buttons */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.3
      }} className="absolute bottom-8 right-8 z-10 flex flex-col sm:flex-row gap-3">
          
          <a href="https://sso.teachable.com/secure/335735/identity/login/otp" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-background/20 backdrop-blur-sm text-primary-foreground border border-primary-foreground/30 rounded-full font-medium hover:bg-background/30 transition-colors text-center">
            Acceso
          </a>
        </motion.div>
      </section>

      {/* Courses Section */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionTitle title="Nuestros Cursos" subtitle="Formación espiritual y certificaciones en cristaloterapia" />

          {/* Publicados */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {publishedCourses.map((course, index) => <motion.div key={course.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} onClick={() => handleCourseClick(course.id)} className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1">
                <div className="aspect-video flex items-center justify-center overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  {course.tag && <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-2">
                      {course.tag}
                    </span>}
                  <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                    {course.subtitle}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-muted-foreground">{course.author}</span>
                    <span className="text-primary font-medium text-sm">{course.price}</span>
                  </div>
                </div>
              </motion.div>)}
          </div>

          {/* Próximamente */}
          <div className="mt-16">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <h2 className="font-serif text-2xl text-foreground">Nuestros próximos cursos</h2>
              <div className="h-px flex-1 bg-border" />
            </div>
            <p className="text-center text-muted-foreground text-sm mt-3">
              Muy pronto abriremos inscripciones. Da click para ver el detalle.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {upcomingCourses.map((course, index) => <motion.div key={course.id} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.06
            }} onClick={() => handleCourseClick(course.id)} className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1">
                  <div className="aspect-video flex items-center justify-center overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-5">
                    {course.tag && <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-2">
                        {course.tag}
                      </span>}
                    <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 line-clamp-2">{course.subtitle}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-muted-foreground">{course.author}</span>
                      <span className="text-primary font-medium text-sm">{course.price}</span>
                    </div>
                  </div>
                </motion.div>)}
            </div>
          </div>

          {/* CTA Button */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.5
        }} className="flex justify-center mt-12">
            <a href="https://onesomosuno.teachable.com/" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors">
              Ver todos los cursos
            </a>
          </motion.div>
        </div>
      </section>

      {/* Founders */}
      <section className="section-padding section-beige">
        <div className="container mx-auto">
          <SectionTitle title="Nuestros Fundadores" subtitle="Guías espirituales con más de 20 años de experiencia en sanación energética" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            {/* Claudia */}
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-64 md:h-auto flex-shrink-0">
                <img src={claudiaImage} alt="Claudia Lechuga" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-primary">Claudia Lechuga</h3>
                <p className="text-accent italic mt-1">Harmangal Kaur, Bolon Cauac</p>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  Canalizadora, Maestra Espiritual, Terapeuta en Sanación Energética,
                  Sacerdotisa Magdala y Crystal Master. Fundadora de ONE Somos Uno,
                  proyecto de conciencia para compartir herramientas de sanación y
                  autoconocimiento.
                </p>
              </div>
            </motion.div>

            {/* Jorge */}
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-64 md:h-auto flex-shrink-0">
                <img src={jorgeImage} alt="Jorge Murillo" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-primary">Jorge Murillo</h3>
                <p className="text-accent italic mt-1">Harmangal Singh, Hun Muluc</p>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  Más de 40 años practicando meditación y 20 años ligado a la práctica
                  del yoga. Certificado en Cristaloterapia y Reiki, comparte su camino
                  de desarrollo integral en cuerpo, mente y espíritu.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Retiros */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="bg-card rounded-2xl border border-border/50 p-8 md:p-12 text-center">
            <Compass className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Retiros Espirituales</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
              Viajes iniciáticos a lugares sagrados del planeta: Egipto, Glastonbury, Chichén Itzá, 
              México Mágico y Sedona. Experiencias de transformación para recordar quién eres.
            </p>
            <Link
              to="/retiros"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              Conocer nuestros retiros
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Course Modal */}
      <CourseModal isOpen={!!selectedCourse} onClose={() => setSelectedCourse(null)} courseId={selectedCourse} />
    </Layout>;
}