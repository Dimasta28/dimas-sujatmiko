'use client';

import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function Home() {
  const { t } = useLanguage();
  const whatsappNumber = '6282340211624';
  const whatsappMessage = encodeURIComponent("Halo Dimas, saya melihat portofolio Anda dan tertarik untuk berdiskusi lebih lanjut.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const projects = [
    {
      id: "linkstore",
      title: "Linkstore.my.id",
      description: "Solusi cerdas untuk mengelola dan membagikan seluruh tautan penting Anda dalam satu halaman profil yang dipersonalisasi. Dibangun dengan fokus pada kecepatan dan kemudahan akses melalui Next.js dan Firebase.",
      url: "https://linkstore.my.id"
    },
    {
      id: "kemasid",
      title: "Kemasid",
      description: "Etalase digital global untuk pemimpin industri pengemasan kosmetik (Kemas PKG). Menampilkan keunggulan dalam manufaktur inovatif, keberlanjutan, dan standar kualitas internasional.",
      url: "https://kemasid.vercel.app/"
    },
    {
      id: "ningratwedding",
      title: "Ningrat Wedding",
      description: "Platform undangan pernikahan digital modern yang menghadirkan desain eksklusif dan pengalaman pengguna yang mempesona bagi tamu undangan Anda di hari yang tak terlupakan.",
      url: "https://ningratwedding.id/"
    },
    {
      id: "visualkitha",
      title: "Visualkitha",
      description: "Penyedia layanan penyewaan videotron profesional yang mentransformasikan visual acara Anda menjadi lebih epik, ikonik, dan berdampak melalui kualitas layar yang memukau.",
      url: "https://www.visualkitha.id/"
    },
    {
      id: "pobsikubar",
      title: "POBSI Kutai Barat",
      description: "Portal resmi Federasi Olahraga Biliar Seluruh Indonesia di wilayah Kutai Barat, memudahkan pengelolaan turnamen dan manajemen data atlet secara terpusat.",
      url: "https://pobsikubar.vercel.app/home"
    },
    {
      id: "qiuqiukubar",
      title: "QiuQiu Kubar",
      description: "Destinasi gaya hidup eksklusif di Kutai Barat, menghadirkan portal premium untuk bar, lounge, dan sistem keanggotaan (membership) dengan navigasi yang halus dan elegan.",
      url: "https://qiuqiukubar.com/"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 inline-block">
            <span className="inline-block overflow-hidden whitespace-nowrap border-r-4 border-r-primary pr-2 animate-typing-h1">
              Dimas Sujatmiko
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-grainy-fade-in [animation-delay:2s]">
            {t("hero.subtitle")}
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up [animation-delay:2.5s]">
            <Button size="lg" asChild>
              <Link href="#projects">{t("hero.cta_work")}</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">{t("hero.cta_contact")}</Link>
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-32">
          <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in-up">{t("about.title")}</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="w-48 h-48 md:w-64 md:h-64 relative rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2Ffoto%20profil%20dimas%20sujatmiko-d7666e2e-5e17-4e70-9814-2dd0576fb1fd.jpg?alt=media&token=019f95df-5397-4335-bdbc-b3a3620ff6c0"
                alt="Dimas Sujatmiko"
                fill
                style={{ objectFit: "cover" }}
                data-ai-hint="profile picture"
              />
            </div>
            <p className="text-lg text-muted-foreground text-center md:text-left animate-blur-zoom-in [animation-delay:3s]">
              {t("about.bio")}
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="container mx-auto px-4 py-32">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in-up">
            {t("web_projects.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="flex flex-col gap-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative group">
                  {/* Browser-like frame */}
                  <div className="bg-muted-foreground/10 border border-border rounded-t-xl py-2 px-4 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                    </div>
                    <div className="flex-grow mx-4 bg-background/50 rounded-md py-1 px-3 text-[10px] text-muted-foreground truncate border border-border/50 text-center">
                      {project.url}
                    </div>
                  </div>
                  <div className="w-full aspect-video border-x border-b border-border rounded-b-xl overflow-hidden shadow-lg bg-white relative">
                    <iframe
                      src={project.url}
                      className="w-full h-full border-none"
                      title={project.title}
                      loading="lazy"
                    />
                    {/* Overlay for hover effect */}
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/5 transition-colors pointer-events-none" />
                  </div>
                </div>
                <div className="px-2">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {t(`web_projects.projects.${project.id}.description`)}
                  </p>
                  <Button variant="outline" size="sm" asChild className="group/btn">
                    <Link href={project.url} target="_blank" className="flex items-center gap-2">
                      {t("web_projects.view_live")}
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mobile Applications Section */}
        <section id="mobile-apps" className="container mx-auto px-4 py-32">
          <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in-up">{t("mobile_apps.title")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { id: 'qiuqiu', title: 'QiuQiu Mobile', src: 'https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FQiu%20Qiu%20Kubar-81203061-f3b1-4f1b-ba75-019315358043.png?alt=media&token=60713063-2708-466d-9781-ca41fc021966' },
              { id: 'ticket', title: 'Ticket App', src: 'https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FTiket%20Bus-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966' },
              { id: 'event', title: 'Event Portal', src: 'https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FEvent%20Hub-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966' },
              { id: 'booking', title: 'Booking System', src: 'https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FBooking%20App-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966' }
            ].map((app, index) => (
              <div key={app.id} className="flex flex-col items-center gap-4 text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-full aspect-[9/16] relative rounded-3xl overflow-hidden border-8 border-muted shadow-2xl transition-transform hover:scale-105">
                  <Image
                    src={app.src}
                    alt={app.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <h3 className="text-xl font-semibold">{app.title}</h3>
                <p className="text-sm text-muted-foreground">{t(`mobile_apps.apps.${app.id}.description`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-4 py-32 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-8">{t("contact.title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {t("contact.description")}
          </p>
          <Button size="lg" asChild className="animate-pulse">
            <Link href={whatsappUrl} target="_blank">
              {t("contact.button")}
            </Link>
          </Button>
        </section>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 text-center border-t border-border/50 text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Dimas Sujatmiko. {t("footer.rights")}</p>
      </footer>
    </div>
  );
}
