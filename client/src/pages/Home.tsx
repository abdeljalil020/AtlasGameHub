import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TemplatesShowcase from "@/components/TemplatesShowcase";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="fixed right-4 top-20 z-40">
        <ThemeToggle />
      </div>
      <Header cartItemCount={0} />
      <Hero />
      <TemplatesShowcase />
      
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold lg:text-4xl">
              Why Choose <span className="text-primary">Atlas Game Hub</span>?
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center space-y-3">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold">Guaranteed Compatibility</h3>
              <p className="text-muted-foreground">
                Every template is tested and verified. Our configurator prevents incompatible parts selection.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
                <svg className="h-8 w-8 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold">Algeria-Wide Delivery</h3>
              <p className="text-muted-foreground">
                Cash on delivery to all 58 wilayas. Track your order from assembly to doorstep.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold">Expert Assembly</h3>
              <p className="text-muted-foreground">
                Professional technicians build your PC with free assembly included on all templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
