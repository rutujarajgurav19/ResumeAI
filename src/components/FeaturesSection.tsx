import { Upload, MessageSquare, Mic, BarChart3, Brain, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import aiFeatures from "@/assets/ai-features.jpg"
import voiceAnalysis from "@/assets/voice-analysis.jpg"

const FeaturesSection = () => {
  const features = [
    {
      icon: Upload,
      title: "Smart Resume Analysis",
      description: "Upload your resume and our AI automatically extracts key skills and experiences to generate relevant questions.",
      color: "text-primary"
    },
    {
      icon: MessageSquare,
      title: "Tailored Questions",
      description: "Get industry-specific interview questions based on your target role and experience level.",
      color: "text-accent"
    },
    {
      icon: Mic,
      title: "Voice Recording",
      description: "Practice with real voice recording and get feedback on your speech patterns and confidence.",
      color: "text-primary-glow"
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Detailed scoring on communication skills, technical knowledge, and overall interview performance.",
      color: "text-primary"
    },
    {
      icon: Brain,
      title: "AI-Powered Feedback",
      description: "Advanced natural language processing provides personalized recommendations for improvement.",
      color: "text-accent"
    },
    {
      icon: Clock,
      title: "Progress Tracking",
      description: "Monitor your improvement over time with detailed analytics and performance trends.",
      color: "text-primary-glow"
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Revolutionize Your 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Interview</span> Preparation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our AI-powered platform combines cutting-edge technology with proven interview techniques 
            to help you land your dream job.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-primary/10 flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Showcases */}
        <div className="space-y-20">
          {/* AI Features */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Advanced AI Technology
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our sophisticated neural networks analyze your responses across multiple dimensions, 
                providing insights that go beyond simple keyword matching.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Natural Language Processing for content analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Sentiment analysis for confidence measurement</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
                  <span>Industry-specific evaluation criteria</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src={aiFeatures} 
                alt="AI Features" 
                className="rounded-2xl shadow-medium w-full"
              />
              <div className="absolute inset-0 bg-gradient-primary/5 rounded-2xl"></div>
            </div>
          </div>

          {/* Voice Analysis */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Real-Time Voice Analysis
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Get instant feedback on your speaking patterns, pace, and confidence level. 
                Our voice analysis helps you project professionalism and clarity.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Speech clarity and pronunciation analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Pace and rhythm optimization</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
                  <span>Confidence level measurement</span>
                </li>
              </ul>
            </div>
            <div className="relative lg:order-1">
              <img 
                src={voiceAnalysis} 
                alt="Voice Analysis" 
                className="rounded-2xl shadow-medium w-full"
              />
              <div className="absolute inset-0 bg-gradient-primary/5 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection