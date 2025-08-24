import React from 'react';
import { Brain, FileText, Video, Clock, Zap, Database, Globe, Shield, BookOpen, Target } from 'lucide-react';

const AIFeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Question Generation",
      description: "Automatically generate intelligent questions based on your study materials using AWS Bedrock's advanced AI models.",
      color: "from-sapphire to-sapphire-light",
      shadow: "shadow-sapphire"
    },
    {
      icon: FileText,
      title: "Smart Document Analysis",
      description: "AI-powered content analysis that extracts key concepts, identifies important topics, and creates comprehensive summaries.",
      color: "from-amethyst to-amethyst-light",
      shadow: "shadow-amethyst"
    },
    {
      icon: Video,
      title: "Learning Recommendations",
      description: "Get personalized video and article recommendations from YouTube, Medium, Coursera, and other learning platforms.",
      color: "from-emerald to-emerald-light",
      shadow: "shadow-emerald"
    },
    {
      icon: Clock,
      title: "Study Optimization",
      description: "AI-powered study planning with spaced repetition, progress tracking, and personalized learning schedules.",
      color: "from-gold to-gold-light",
      shadow: "shadow-gold"
    }
  ];

  const awsServices = [
    { name: "Amazon S3", icon: Database, description: "Secure file storage", color: "text-sapphire" },
    { name: "AWS Bedrock", icon: Brain, description: "AI model access", color: "text-amethyst" },
    { name: "AWS Lambda", icon: Zap, description: "Serverless processing", color: "text-emerald" },
    { name: "DynamoDB", icon: Database, description: "NoSQL database", color: "text-gold" },
    { name: "API Gateway", icon: Globe, description: "API management", color: "text-ruby" }
  ];

  const studyTools = [
    { name: "Question Generator", icon: Brain, description: "AI-powered quiz creation", color: "text-sapphire" },
    { name: "Document Summarizer", icon: FileText, description: "Smart content analysis", color: "text-emerald" },
    { name: "YouTube Integration", icon: Video, description: "Video recommendations", color: "text-ruby" },
    { name: "Wikipedia Verification", icon: BookOpen, description: "Content validation", color: "text-sapphire" },
    { name: "Study Optimizer", icon: Target, description: "Learning enhancement", color: "text-gold" }
  ];

  return (
    <section className="section-padding bg-black-primary relative overflow-hidden">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #FFD700 1px, transparent 1px), linear-gradient(-45deg, #10B981 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            AI-Powered Study Tools
          </h2>
          <p className="text-xl text-silver max-w-3xl mx-auto">
            Experience the future of education with our advanced AI features powered by AWS Bedrock and integrated with leading learning platforms.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="luxury-card p-6 rounded-xl group hover:scale-105 transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon with gradient background */}
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${feature.shadow}`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-silver leading-relaxed mb-4">
                {feature.description}
              </p>
              
              {/* AWS Feature Badge */}
              <div className="inline-flex items-center bg-black-secondary/80 rounded-full px-3 py-1 border border-gold/30">
                <div className="w-2 h-2 bg-gold rounded-full mr-2 animate-pulse"></div>
                <span className="text-gold text-xs font-medium">AWS Feature</span>
              </div>
            </div>
          ))}
        </div>

        {/* Study Tools Showcase */}
        <div className="text-center mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Comprehensive Study Tools
          </h3>
          <p className="text-silver mb-8">
            Everything you need for effective learning in one place
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {studyTools.map((tool, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-black-tertiary to-charcoal rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-charcoal/30">
                  <tool.icon className={`w-8 h-8 ${tool.color}`} />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{tool.name}</h4>
                <p className="text-silver text-xs">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AWS Services Showcase */}
        <div className="text-center mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Powered by AWS Services
          </h3>
          <p className="text-silver mb-8">
            Built on a robust AWS infrastructure for scalability, security, and performance
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {awsServices.map((service, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-black-tertiary to-charcoal rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-charcoal/30">
                  <service.icon className={`w-8 h-8 ${service.color}`} />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{service.name}</h4>
                <p className="text-silver text-xs">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AWS Integration Info */}
        <div className="max-w-4xl mx-auto">
          <div className="luxury-card p-8 rounded-2xl text-center border border-gold/20">
            <div className="w-20 h-20 bg-gradient-to-r from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold">
              <Shield className="w-10 h-10 text-black" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">
              Enterprise-Grade AWS Integration
            </h3>
            
            <p className="text-silver mb-6 leading-relaxed">
              Our platform leverages the full power of AWS infrastructure, ensuring enterprise-level security, 
              scalability, and reliability. From S3 storage to Bedrock AI, every component is optimized for 
              performance and security.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center text-emerald">
                <div className="w-2 h-2 bg-emerald rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium">99.9% Uptime</span>
              </div>
              <div className="flex items-center text-sapphire">
                <div className="w-2 h-2 bg-sapphire rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium">End-to-End Encryption</span>
              </div>
              <div className="flex items-center text-amethyst">
                <div className="w-2 h-2 bg-amethyst rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium">Global CDN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIFeaturesSection;