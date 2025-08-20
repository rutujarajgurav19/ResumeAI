import { useState } from "react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, Mic, MicOff, Play, RotateCcw, FileText, Briefcase } from "lucide-react"

const InterviewSimulator = () => {
  const [step, setStep] = useState(1)
  const [isRecording, setIsRecording] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [progress, setProgress] = useState(0)

  const questions = [
    "Tell me about yourself and your background.",
    "Why are you interested in this position?",
    "What are your greatest strengths?",
    "Describe a challenging project you worked on.",
    "Where do you see yourself in five years?"
  ]

  const handleStartRecording = () => {
    setIsRecording(true)
    // Simulate recording progress
    let progressCount = 0
    const interval = setInterval(() => {
      progressCount += 2
      setProgress(progressCount)
      if (progressCount >= 100) {
        clearInterval(interval)
        setIsRecording(false)
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1)
          setProgress(0)
        } else {
          setStep(4) // Go to results
        }
      }
    }, 100)
  }

  const resetSimulation = () => {
    setStep(1)
    setCurrentQuestion(0)
    setProgress(0)
    setIsRecording(false)
  }

  if (step === 1) {
    return (
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Start Your Interview Practice
              </h2>
              <p className="text-xl text-muted-foreground">
                Upload your resume and select your target role to get started
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Resume Upload */}
              <Card className="bg-gradient-card border-0 shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-primary" />
                    Upload Resume
                  </CardTitle>
                  <CardDescription>
                    Upload your resume to generate personalized questions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop your resume or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supports PDF, DOC, DOCX
                  </p>
                  </div>
                  <Button 
                  className="w-full" 
                  variant="ghost" 
                  onClick={() => document.getElementById('fileInput')?.click()}
                  >
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                  </Button>
                  <input 
                  type="file" 
                  id="fileInput" 
                  className="hidden" 
                  accept=".pdf,.doc,.docx" 
                  title="Upload your resume file" 
                  placeholder="Choose a file to upload" 
                  />
                </CardContent>
              </Card>

              {/* Job Role Selection */}
              <Card className="bg-gradient-card border-0 shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Briefcase className="w-6 h-6 text-accent" />
                    Target Role
                  </CardTitle>
                  <CardDescription>
                    Select the position you're interviewing for
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="role">Job Title</Label>
                    <Input id="role" placeholder="e.g., Software Engineer" />
                  </div>
                  <div>
                    <Label htmlFor="level">Experience Level</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                        <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                        <SelectItem value="senior">Senior Level (5+ years)</SelectItem>
                        <SelectItem value="lead">Lead/Manager</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="industry">Industry</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech">Technology</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Button 
                variant="hero" 
                size="xl" 
                onClick={() => setStep(2)}
                className="px-12"
              >
                Generate Questions
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (step === 2) {
    return (
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Questions Generated Successfully
              </h2>
              <p className="text-xl text-muted-foreground">
                Based on your profile, we've created {questions.length} personalized questions
              </p>
            </div>

            <Card className="bg-gradient-card border-0 shadow-soft mb-8">
              <CardHeader>
                <CardTitle>Your Personalized Interview Questions</CardTitle>
                <CardDescription>
                  These questions are tailored to your experience and target role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {questions.map((question, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                      <Badge variant="secondary" className="mt-1">
                        {index + 1}
                      </Badge>
                      <p className="text-foreground">{question}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button 
                variant="hero" 
                size="xl" 
                onClick={() => setStep(3)}
                className="px-12"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Interview Practice
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (step === 3) {
    return (
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4">
                Question {currentQuestion + 1} of {questions.length}
              </Badge>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {questions[currentQuestion]}
              </h2>
              <p className="text-muted-foreground">
                Take your time to think, then click record when you're ready to answer
              </p>
            </div>

            <Card className="bg-gradient-card border-0 shadow-soft">
              <CardContent className="p-12 text-center">
                {!isRecording ? (
                  <div className="space-y-6">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Mic className="w-12 h-12 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Ready to Record?</h3>
                      <p className="text-muted-foreground mb-6">
                        Click the button below when you're ready to start your answer
                      </p>
                      <Button 
                        variant="recording" 
                        size="xl" 
                        onClick={handleStartRecording}
                        className="px-12"
                      >
                        <Mic className="w-5 h-5 mr-2" />
                        Start Recording
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="w-24 h-24 bg-destructive/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <MicOff className="w-12 h-12 text-destructive" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-destructive">Recording...</h3>
                      <p className="text-muted-foreground mb-6">
                        Speak clearly and take your time with your answer
                      </p>
                      <Progress value={progress} className="w-full max-w-md mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">
                        {Math.round(progress)}% complete
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="text-center mt-8">
              <Button variant="ghost" onClick={resetSimulation}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Start Over
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Step 4 - Results
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Interview Complete! 🎉
            </h2>
            <p className="text-xl text-muted-foreground">
              Here's your detailed performance analysis and feedback
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="bg-gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>Overall Score</CardTitle>
                <CardDescription>Based on all evaluation criteria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">87%</div>
                  <Badge variant="secondary">Excellent Performance</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>Key Strengths</CardTitle>
                <CardDescription>What you did well</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Clear communication</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm">Relevant examples</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
                  <span className="text-sm">Professional tone</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-card border-0 shadow-soft mb-8">
            <CardHeader>
              <CardTitle>Detailed Analysis</CardTitle>
              <CardDescription>Performance breakdown by category</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Communication Skills</span>
                  <span className="font-semibold">92%</span>
                </div>
                <Progress value={92} />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Technical Knowledge</span>
                  <span className="font-semibold">85%</span>
                </div>
                <Progress value={85} />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Problem Solving</span>
                  <span className="font-semibold">78%</span>
                </div>
                <Progress value={78} />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Confidence Level</span>
                  <span className="font-semibold">90%</span>
                </div>
                <Progress value={90} />
              </div>
            </CardContent>
          </Card>

          <div className="text-center space-x-4">
            <Button variant="hero" size="xl" onClick={resetSimulation}>
              Practice Again
            </Button>
            <Button variant="glass" size="xl">
              Download Report
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InterviewSimulator