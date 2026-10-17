import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button, Label } from "@/components/sol9";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { Nav } from "./Home";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        noindex
        canonical={`https://solgroup.co.th${location.pathname}`}
        title="Page Not Found | SOL9"
        description="The page you're looking for doesn't exist. Let's get you back to SOL9."
      />
      
      <Nav />
      
      <main className="flex-1 flex items-center justify-center pt-20">
        <div className="container-wide">
          <div className="max-w-xl mx-auto text-center py-20">
            {/* 404 Display */}
            <div className="mb-8">
              <span className="font-display text-[120px] md:text-[180px] leading-none text-muted-foreground/20">
                404
              </span>
            </div>
            
            <Label className="mb-4 block">Page Not Found</Label>
            
            <h1 className="font-secondary text-3xl md:text-4xl mb-4">
              Wrong turn, friend.
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              The page you're looking for has either moved, been removed, or never existed. 
              Let's get you somewhere more delicious.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/">
                <Button variant="primary">Back to Home</Button>
              </a>
              <a href="/dinner/">
                <Button variant="secondary">View Menu</Button>
              </a>
            </div>
            
            {/* Quick Links */}
            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Looking for something specific?</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="/" className="text-sm text-foreground hover:text-highlight transition-colors">
                  Home
                </a>
                <span className="text-muted-foreground/30">·</span>
                <a href="/drinks/" className="text-sm text-foreground hover:text-highlight transition-colors">
                  Drinks
                </a>
                <span className="text-muted-foreground/30">·</span>
                <a href="/contact/" className="text-sm text-foreground hover:text-highlight transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <SiteFooter />
    </div>
  );
};

export default NotFound;
