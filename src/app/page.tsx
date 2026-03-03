'use client';

import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const whatsappNumber = '6282340211624';
  const whatsappMessage = encodeURIComponent("Halo Dimas, saya melihat portofolio Anda dan tertarik untuk berdiskusi lebih lanjut.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const projects = [
    {
      title: "Linkstore.my.id",
      description: "Solusi cerdas untuk mengelola dan membagikan seluruh tautan penting Anda dalam satu halaman profil yang dipersonalisasi. Dibangun dengan fokus pada kecepatan dan kemudahan akses melalui Next.js dan Firebase.",
      url: "https://linkstore.my.id"
    },
    {
      title: "Kemasid",
      description: "Etalase digital global untuk pemimpin industri pengemasan kosmetik (Kemas PKG). Menampilkan keunggulan dalam manufaktur inovatif, keberlanjutan, dan standar kualitas internasional.",
      url: "https://kemasid.vercel.app/"
    },
    {
      title: "Ningrat Wedding",
      description: "Platform undangan pernikahan digital modern yang menghadirkan desain eksklusif dan pengalaman pengguna yang mempesona bagi tamu undangan Anda di hari yang tak terlupakan.",
      url: "https://ningratwedding.id/"
    },
    {
      title: "Visualkitha",
      description: "Penyedia layanan penyewaan videotron profesional yang mentransformasikan visual acara Anda menjadi lebih epik, ikonik, dan berdampak melalui kualitas layar yang memukau.",
      url: "https://www.visualkitha.id/"
    },
    {
      title: "POBSI Kutai Barat",
      description: "Portal resmi Federasi Olahraga Biliar Seluruh Indonesia di wilayah Kutai Barat, memudahkan pengelolaan turnamen dan manajemen data atlet secara terpusat.",
      url: "https://pobsikubar.vercel.app/home"
    },
    {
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
            Web & Mobile App Developer | Membangun Solusi Digital Premium
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up [animation-delay:2.5s]">
            <Button size="lg" asChild>
              <Link href="#projects">View My Work</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={whatsappUrl} target="_blank">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="w-6 h-6 mr-2"
                >
                  <path
                    fill="#fff"
                    d="M4.9,43.3l2.7-9.8C5.9,30.6,5,27.3,5,24C5,13.5,13.5,5,24,5c5.1,0,9.8,2,13.4,5.6	C41,14.2,43,18.9,43,24c0,10.5-8.5,19-19,19c0,0,0,0,0,0h0c-3.2,0-6.3-0.8-9.1-2.3L4.9,43.3z"
                  ></path>
                  <path
                    fill="#fff"
                    d="M4.9,43.8c-0.1,0-0.3-0.1-0.4-0.1c-0.1-0.1-0.2-0.3-0.1-0.5L7,33.5c-1.6-2.9-2.5-6.2-2.5-9.6	C4.5,13.2,13.3,4.5,24,4.5c5.2,0,10.1,2,13.8,5.7c3.7,3.7,5.7,8.6,5.7,13.8c0,10.7-8.7,19.5-19.5,19.5c-3.2,0-6.3-0.8-9.1-2.3	L5,43.8C5,43.8,4.9,43.8,4.9,43.8z"
                  ></path>
                  <path
                    fill="#cfd8dc"
                    d="M24,5c5.1,0,9.8,2,13.4,5.6C41,14.2,43,18.9,43,24c0,10.5-8.5,19-19,19h0c-3.2,0-6.3-0.8-9.1-2.3	L4.9,43.3l2.7-9.8C5.9,30.6,5,27.3,5,24C5,13.5,13.5,5,24,5 M24,43L24,43L24,43 M24,43L24,43L24,43 M24,4L24,4C13,4,4,13,4,24	c0,3.4,0.8,6.7,2.5,9.6L3.9,43c-0.1,0.3,0,0.7,0.3,1c0.2,0.2,0.4,0.3,0.7,0.3c0.1,0,0.2,0,0.3,0l9.7-2.5c2.8,1.5,6,2.2,9.2,2.2	c11,0,20-9,20-20c0-5.3-2.1-10.4-5.8-14.1C34.4,6.1,29.4,4,24,4L24,4z"
                  ></path>
                  <path
                    fill="#40c351"
                    d="M35.2,12.8c-3-3-6.9-4.6-11.2-4.6C15.3,8.2,8.2,15.3,8.2,24c0,3,0.8,5.9,2.4,8.4L11,33l-1.6,5.8	l6-1.6l0.6,0.3c2.4,1.4,5.2,2.2,8,2.2h0c8.7,0,15.8-7.1,15.8-15.8C39.8,19.8,38.2,15.8,35.2,12.8z"
                  ></path>
                  <path
                    fill="#fff"
                    fillRule="evenodd"
                    d="M19.3,16c-0.4-0.8-0.7-0.8-1.1-0.8c-0.3,0-0.6,0-0.9,0	s-0.8,0.1-1.3,0.6c-0.4,0.5-1.7,1.6-1.7,4s1.7,4.6,1.9,4.9s3.3,5.3,8.1,7.2c4,1.6,4.8,1.3,5.7,1.2c0.9-0.1,2.8-1.1,3.2-2.3	c0.4-1.1,0.4-2.1,0.3-2.3c-0.1-0.2-0.4-0.3-0.9-0.6s-2.8-1.4-3.2-1.5c-0.4-0.2-0.8-0.2-1.1,0.2c-0.3,0.5-1.2,1.5-1.5,1.9	c-0.3,0.3-0.6,0.4-1,0.1c-0.5-0.2-2-0.7-3.8-2.4c-1.4-1.3-2.4-2.8-2.6-3.3c-0.3-0.5,0-0.7,0.2-1c0.2-0.2,0.5-0.6,0.7-0.8	c0.2-0.3,0.3-0.5,0.5-0.8c0.2-0.3,0.1-0.6,0-0.8C20.6,19.3,19.7,17,19.3,16z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                Get In Touch
              </Link>
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
          <div className="flex flex-col md:flex-row items-center gap-12">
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
              Selamat datang! Saya Dimas Sujatmiko, seorang Web & Mobile App Developer yang berdedikasi untuk menghadirkan solusi digital inovatif dengan presisi visual yang tinggi. Menggabungkan keahlian mendalam dalam ekosistem React, Next.js, dan React Native, saya fokus pada penciptaan antarmuka pengguna yang elegan, responsif, dan fungsional. Dengan latar belakang kecintaan terhadap fotografi, saya membawa perspektif estetika yang tajam ke dalam setiap baris kode yang saya tulis.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="bg-card/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {projects.map((project, index) => (
                <div key={index} className="flex flex-col gap-4">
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
                    </div>
                  </div>
                  <div className="px-2">
                    <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={project.url} target="_blank">
                        View Live Site <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Mobile Applications Section */}
        <section id="mobile-apps" className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">Koleksi Aplikasi Mobile</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-full aspect-[9/16] relative rounded-3xl overflow-hidden border-8 border-muted shadow-2xl transition-transform hover:scale-105">
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FQiu%20Qiu%20Kubar-81203061-f3b1-4f1b-ba75-019315358043.png?alt=media&token=60713063-2708-466d-9781-ca41fc021966"
                  alt="QiuQiu Mobile"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="text-xl font-semibold">QiuQiu Mobile</h3>
              <p className="text-sm text-muted-foreground">Aplikasi gaya hidup untuk akses eksklusif bar dan lounge.</p>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-full aspect-[9/16] relative rounded-3xl overflow-hidden border-8 border-muted shadow-2xl transition-transform hover:scale-105">
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FTiket%20Bus-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966"
                  alt="Ticket App"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="text-xl font-semibold">Ticket App</h3>
              <p className="text-sm text-muted-foreground">Sistem manajemen tiket efisien untuk berbagai jenis layanan.</p>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-full aspect-[9/16] relative rounded-3xl overflow-hidden border-8 border-muted shadow-2xl transition-transform hover:scale-105">
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FEvent%20Hub-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966"
                  alt="Event Portal"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="text-xl font-semibold">Event Portal</h3>
              <p className="text-sm text-muted-foreground">Platform terpadu untuk pencarian dan pemesanan tiket acara.</p>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-full aspect-[9/16] relative rounded-3xl overflow-hidden border-8 border-muted shadow-2xl transition-transform hover:scale-105">
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/studio-766066183-68f1e.firebasestorage.app/o/Portosaya%2FBooking%20App-1740621419736-6701b13b-852a-4389-9b43-2680e922116b.png?alt=media&token=40713063-2708-466d-9781-ca41fc021966"
                  alt="Booking System"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="text-xl font-semibold">Booking System</h3>
              <p className="text-sm text-muted-foreground">Solusi reservasi instan dengan antarmuka yang intuitif.</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl font-bold text-center mb-8">Get In Touch</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me.
          </p>
          <Button size="lg" asChild>
            <Link href={whatsappUrl} target="_blank">
              Contact Me
            </Link>
          </Button>
        </section>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Dimas Sujatmiko. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
