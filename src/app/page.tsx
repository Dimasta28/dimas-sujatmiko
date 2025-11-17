'use client';

import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Your Name</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Your Professional Title | Web Developer, Designer, etc.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg">View My Work</Button>
            <Button size="lg" variant="outline">
              Get In Touch
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48 md:w-64 md:h-64 relative rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="https://picsum.photos/seed/profile/400/400"
                alt="Your Name"
                fill
                objectFit="cover"
              />
            </div>
            <p className="text-lg text-muted-foreground text-center md:text-left">
              Welcome to my portfolio! I am a passionate and creative individual
              with experience in building modern web applications. I specialize in
              React, Next.js, and creating beautiful user interfaces. Feel free
              to explore my projects and get in touch.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="bg-card/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Project Card 1 */}
              <Card>
                <div className="w-full h-48 relative">
                   <Image
                    src="https://picsum.photos/seed/project1/600/400"
                    alt="Project 1"
                    fill
                    objectFit="cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Project One</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    A brief description of the project, its purpose, and the
                    technologies used.
                  </p>
                  <Button variant="link" className="p-0">
                    View Project <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Project Card 2 */}
              <Card>
                <div className="w-full h-48 relative">
                   <Image
                    src="https://picsum.photos/seed/project2/600/400"
                    alt="Project 2"
                    fill
                    objectFit="cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Project Two</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    A brief description of the project, its purpose, and the
                    technologies used.
                  </p>
                  <Button variant="link" className="p-0">
                    View Project <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Project Card 3 */}
              <Card>
                <div className="w-full h-48 relative">
                   <Image
                    src="https://picsum.photos/seed/project3/600/400"
                    alt="Project 3"
                    fill
                    objectFit="cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Project Three</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    A brief description of the project, its purpose, and the
                    technologies used.
                  </p>
                  <Button variant="link" className="p-0">
                    View Project <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Your Name. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
