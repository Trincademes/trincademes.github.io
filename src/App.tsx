import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

export function App() {
  const [modalVideo, setModalVideo] = useState<{ src: string | null; title: string }>({
    src: null,
    title: '',
  });

  const handleOpenVideo = (src: string, title: string) => {
    setModalVideo({ src, title });
  };

  const handleCloseVideo = () => {
    setModalVideo({ src: null, title: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects onOpenVideo={handleOpenVideo} />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <VideoModal
        videoSrc={modalVideo.src}
        title={modalVideo.title}
        onClose={handleCloseVideo}
      />
    </div>
  );
}

export default App;
