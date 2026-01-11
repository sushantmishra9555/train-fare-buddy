import Header from "@/components/Header";
import FareCalculator from "@/components/FareCalculator";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-8 animate-fade-up">
            <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-2">
              Quick & Easy Fare Estimation
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from multiple railway routes across India, select your stations and travel class, 
              and get instant fare estimates for your journey.
            </p>
          </div>

          {/* Calculator */}
          <FareCalculator />

          {/* Disclaimer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
              <strong>Disclaimer:</strong> The fares shown are estimates based on the standard Indian Railways fare 
              structure. Actual fares may vary based on dynamic pricing, seasonal changes, and other factors. 
              Please check the official IRCTC website for exact fares.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
