import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Activity,
  FileText,
  Brain,
  Shield,
  Sparkles,
  TrendingUp,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left Column - Main Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Health Insights</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-balance">
              Understand your{" "}
              <span className="bg-clip-text text-primary bg-gradient-to-r from-primary via-accent to-primary">
                medical reports
              </span>{" "}
              in seconds
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
              Upload your lab results and medical reports to receive instant,
              AI-powered analysis with personalized recommendations and
              actionable health insights.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="text-base h-12 px-8 w-full">
                <Link href="/dashboard">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start items-center text-sm text-muted-foreground pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>End-to-End Encrypted</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" />
                <span>Trusted by 50K+ Users</span>
              </div>
            </div>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="relative">
            <div className="grid gap-4">
              {/* Card 1 */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      Upload Any Report
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Blood tests, X-rays, MRI scans, pathology reports - we
                      support all medical document formats
                    </p>
                  </div>
                </div>
              </Card>

              {/* Card 2 */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm  hover:border-accent/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">AI Analysis</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Advanced AI instantly analyzes your results, highlighting
                      concerns and explaining complex medical terms
                    </p>
                  </div>
                </div>
              </Card>

              {/* Card 3 */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm  hover:border-accent/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      Actionable Insights
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Get personalized recommendations, lifestyle changes, and
                      know when to consult your doctor
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse" />
          </div>
        </div>

        {/* Feature Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {[
            { icon: Activity, label: "Reports Analyzed", value: "2.5M+" },
            { icon: Brain, label: "Accuracy Rate", value: "99.2%" },
            { icon: FileText, label: "Report Types", value: "150+" },
            { icon: Shield, label: "Data Security", value: "Bank-Level" },
          ].map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center bg-card/50 backdrop-blur-sm border-muted hover:border-primary/40 transition-colors"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <div className="text-2xl lg:text-3xl font-bold mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
