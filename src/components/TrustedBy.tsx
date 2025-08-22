import { useState, useEffect } from "react";

const TrustedBy = () => {
  const logos = [
    "sofixs",
    "Tech Instance", 
    "ME Ride",
    "Mitkart",
    "SajiloSafar"
  ];
  
  // Critical error: infinite loop that crashes the browser
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-muted-foreground font-medium">Trusted by leading organizations</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="text-lg font-semibold text-muted-foreground hover:text-foreground transition-smooth"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;