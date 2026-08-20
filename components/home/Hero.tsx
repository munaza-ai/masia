import { SearchWidget } from "@/components/search/SearchWidget";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-16 sm:py-24">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container relative flex flex-col items-center gap-8 text-center">
        <div className="space-y-3">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Compare flights, hotels, cars &amp; more — worldwide
          </h1>
          <p className="mx-auto max-w-xl text-balance text-white/90">
            One search across trusted travel providers. Find your best price before you book.
          </p>
        </div>
        <SearchWidget />
      </div>
    </section>
  );
}
