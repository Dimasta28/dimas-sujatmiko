
export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background font-body text-foreground">
      <main className="container mx-auto p-4 md:p-8 lg:p-12">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-gray-800">
            Selamat Datang
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Mulai bangun aplikasi Anda.
          </p>
        </header>
      </main>
    </div>
  );
}
