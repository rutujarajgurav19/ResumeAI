import { Button } from "@/components/ui/enhanced-button"
import { Mic, Brain, Target, ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"
import heroImage from "@/assets/hero-interview.jpg" // Restored the import

const HeroSection = () => {
  const navigate = useNavigate()
  
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-10rem)]">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Brain className="w-4 h-4" />
              AI-Powered Interview Prep
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Master Your
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Interview</span>
              <br />Skills with AI
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Upload your resume, get personalized questions, and receive instant AI feedback on your answers. 
              Transform your interview performance with cutting-edge speech analysis.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                variant="hero" 
                size="xl" 
                className="group" 
                onClick={() => navigate('/interview-simulator')}
              >
                Get Started
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                variant="glass" 
                size="xl"
                onClick={() => navigate('/interview-simulator')}
              >
                Upload Resume
              </Button>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 p-4 bg-card/50 backdrop-blur-sm rounded-lg shadow-soft">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-card-foreground">Personalized</div>
                  <div className="text-sm text-muted-foreground">Custom questions</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card/50 backdrop-blur-sm rounded-lg shadow-soft">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Mic className="w-5 h-5 text-accent" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-card-foreground">Voice Analysis</div>
                  <div className="text-sm text-muted-foreground">Real-time feedback</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card/50 backdrop-blur-sm rounded-lg shadow-soft">
                <div className="w-10 h-10 bg-primary-glow/10 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-glow" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-card-foreground">AI Scoring</div>
                  <div className="text-sm text-muted-foreground">Instant results</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-glow">
              <img 
                src={heroImage} 
                alt="Professional interview preparation"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-primary/10"></div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-medium">
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-card p-6 rounded-xl shadow-medium">
              <div className="text-2xl font-bold text-accent">10k+</div>
              <div className="text-sm text-muted-foreground">Interviews Analyzed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection;
