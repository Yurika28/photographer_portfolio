import Contacts from "@/components/Contacts";
import Header from "@/components/Header";
import Specialty from "@/components/Specialty";
import PhotoList from "@/components/PhotoList";
import Frame from "@/components/Logo-Frame";
import VideoStrip from "@/components/VideoStrip";
import Image from "next/image";
import { getEventVideosByCategory } from "@/library/getEventVideos";
import type { Category } from "@/library/getPhotos";

export default async function Home() {
  const categories: Category[] = ["event", "graduation", "wedding"];
  const videoArrays = await Promise.all(categories.map(getEventVideosByCategory));
  const allVideos = videoArrays.flat().sort(() => Math.random() - 0.5);

  const strip1 = allVideos.slice(0, 4);
  const strip2 = allVideos.slice(4, 8);
  const strip3 = allVideos.slice(8, 12);

  return (
    <div className="flex flex-col items-center overflow-hidden">

      <header id="hero" className="w-full mx-auto">
        <Header/>
      </header>

      <section id="about-me" className="w-full">
        <Specialty/>
      </section>

      <main>

        <section id="my-work" className="w-full bg-neutral-200">

        <Image src="/images/torn-paper-divider-lower.png" alt="page divider" width={1200} height={80} className="w-full h-auto" />

          <Frame text="Foto" route="/foto" />
          <PhotoList/>

          <Image src="/images/torn-paper-divider-upper.png" alt="page divider" width={1200} height={80} className="w-full h-auto" />

        </section>

        <section className="bg-neutral-200">
          <Image src="/images/torn-paper-divider-lower.png" alt="page divider" width={1200} height={80} className="w-full h-auto" />

          <Frame text="Video" route="/videos" />

          <div>
            <VideoStrip videos={strip1} rotate={2} />
            <VideoStrip videos={strip2} rotate={-2} />
            <VideoStrip videos={strip3} rotate={2} />
          </div>

          <Image src="/images/torn-paper-divider-upper.png" alt="page divider" width={1200} height={80} className="w-full h-auto" />

        </section>
      </main>

      

      <footer id="contacts" className="w-full bg-neutral-200" >
        <Image src="/images/torn-paper-divider-lower.png" alt="page divider" width={1200} height={80} className="w-full h-auto" />
        <Contacts/>
      </footer>
      
    </div>
    
  );
}

