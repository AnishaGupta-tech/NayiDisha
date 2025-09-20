import { Link } from "wouter";
import { Rocket, Play, Users, Lightbulb, TrendingUp, Heart } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="mb-8">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Welcome to <span className="text-yellow-200">NayiDisha</span>
              </h1>
              <p className="text-xl md:text-2xl text-white text-opacity-90 max-w-3xl mx-auto leading-relaxed">
                "To empower women to turn everyday skills into stable income and financial freedom."
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/onboarding">
                <button 
                  className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all shadow-lg"
                  data-testid="button-get-started"
                >
                  <Rocket className="w-5 h-5 mr-2 inline" />
                  Get Started
                </button>
              </Link>
              <button 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all"
                data-testid="button-watch-demo"
              >
                <Play className="w-5 h-5 mr-2 inline" />
                Watch Demo
              </button>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-white bg-opacity-10 rounded-xl p-6">
                <Users className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Community Network</h3>
                <p className="text-white text-opacity-80">Connect with women in your area</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6">
                <Lightbulb className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Skill Mapping</h3>
                <p className="text-white text-opacity-80">Discover your hidden talents</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6">
                <TrendingUp className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Income Opportunities</h3>
                <p className="text-white text-opacity-80">Turn skills into sustainable income</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-foreground">NayiDisha</span>
              </div>
              <p className="text-muted-foreground max-w-md">
                Empowering women to turn everyday skills into stable income and financial freedom. 
                Building stronger communities, one success story at a time.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/onboarding" className="hover:text-primary transition-colors">Get Started</Link></li>
                <li><Link href="/opportunities" className="hover:text-primary transition-colors">Opportunities</Link></li>
                <li><Link href="/toolkit" className="hover:text-primary transition-colors">Toolkit</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 NayiDisha. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Facebook</span>
                📘
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Twitter</span>
                🐦
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Instagram</span>
                📷
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
