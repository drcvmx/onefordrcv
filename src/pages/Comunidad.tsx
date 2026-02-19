import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ExternalLink } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import SectionTitle from "@/components/ui/SectionTitle";
import communitySession from "@/assets/community-session.jpg";

type Video = {
  id: string;
  title: string;
  video_id: string;
  sort_order: number;
};

function useVideos() {
  return useQuery({
    queryKey: ["community-videos"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("community_videos")
        .select("id, title, video_id, sort_order")
        .order("sort_order");
      if (error) throw error;
      return data as Video[];
    },
    staleTime: 1000 * 60 * 5,
  });
}

export default function Comunidad() {
  const { data: videos = [], isLoading } = useVideos();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <Layout>
      <SEO
        title="Comunidad ONE · Canal de YouTube"
        description="Mensajes angelicales, meditaciones guiadas y enseñanzas espirituales. Únete a nuestra comunidad de luz en YouTube."
        keywords="meditaciones guiadas, mensajes angelicales, espiritualidad YouTube, cristaloterapia videos"
        url="/comunidad"
      />
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src={communitySession}
            alt="Comunidad ONE"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-purple-dark/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary-foreground"
          >
            Nuestro Canal
          </motion.h1>
          <motion.a
            href="https://www.youtube.com/channel/UCKVeAzZchfLfREyiOncSqwQ"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 mt-6 btn-hero-outline"
          >
            <ExternalLink size={18} />
            Suscríbete en YouTube
          </motion.a>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionTitle
            title="Videos Recientes"
            subtitle="Meditaciones, enseñanzas y mensajes angelicales"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-soft card-hover cursor-pointer group"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                      <Play size={28} className="text-primary-foreground ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <a
              href="https://www.youtube.com/channel/UCKVeAzZchfLfREyiOncSqwQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              <ExternalLink size={18} />
              Ir al canal
            </a>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 p-2 text-primary-foreground hover:text-accent transition-colors"
              >
                <X size={32} />
              </button>
              <div className="aspect-video bg-foreground rounded-2xl overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.video_id}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="font-serif text-xl text-primary-foreground mt-4 text-center">
                {selectedVideo.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
