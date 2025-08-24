import React from 'react';
import { Github, Twitter, Linkedin, Mail, Globe, Zap, Database } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'API', href: '#api' },
      { name: 'Documentation', href: '#docs' }
    ],
    resources: [
      { name: 'Help Center', href: '#help' },
      { name: 'Tutorials', href: '#tutorials' },
      { name: 'Blog', href: '#blog' },
      { name: 'Community', href: '#community' }
    ],
    company: [
      { name: 'About', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Press', href: '#press' },
      { name: 'Partners', href: '#partners' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Cookie Policy', href: '#cookies' },
      { name: 'GDPR', href: '#gdpr' }
    ]
  };

  const awsServices = [
    { name: "Amazon S3", icon: Database, description: "Secure file storage", color: "text-sapphire" },
    { name: "AWS Bedrock", icon: Zap, description: "AI model access", color: "text-amethyst" },
    { name: "AWS Lambda", icon: Zap, description: "Serverless processing", color: "text-emerald" },
    { name: "DynamoDB", icon: Database, description: "NoSQL database", color: "text-gold" },
    { name: "API Gateway", icon: Globe, description: "API management", color: "text-ruby" }
  ];

  return (
    <footer className="bg-black-primary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 75% 75%, #FFD700 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-gold to-gold-light rounded-xl flex items-center justify-center shadow-gold">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl font-bold gradient-text">AI Academic Assistant</span>
            </div>
            <p className="text-silver mb-6 leading-relaxed">
              Transform your study materials into interactive learning experiences with AWS-powered AI technology.
            </p>
            
            {/* AWS Services Badge */}
            <div className="inline-flex items-center bg-black-secondary/80 rounded-full px-4 py-2 border border-emerald/30">
              <div className="w-2 h-2 bg-emerald rounded-full mr-2 animate-pulse"></div>
              <span className="text-emerald text-sm font-medium">Built with AWS</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4 capitalize">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-silver hover:text-gold transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* AWS Services Section */}
        <div className="border-t border-charcoal/30 pt-8 mb-8">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-white mb-2">Powered by AWS Services</h3>
            <p className="text-silver">Enterprise-grade infrastructure for reliable performance</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {awsServices.map((service, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 bg-gradient-to-r from-black-tertiary to-charcoal rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 border border-charcoal/30">
                  <service.icon className={`w-6 h-6 ${service.color}`} />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">{service.name}</h4>
                <p className="text-silver text-xs">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* External APIs Section */}
        <div className="border-t border-charcoal/30 pt-8 mb-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-4">External API Integrations</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'YouTube', color: 'text-ruby' },
                { name: 'Medium', color: 'text-emerald' },
                { name: 'Coursera', color: 'text-sapphire' },
                { name: 'Spotify', color: 'text-amethyst' },
                { name: 'GitHub', color: 'text-silver' }
              ].map((api, index) => (
                <div key={index} className="flex items-center space-x-2 bg-black-secondary/50 rounded-full px-4 py-2 border border-charcoal/30">
                  <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
                  <span className={`text-sm font-medium ${api.color}`}>{api.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-charcoal/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-silver text-sm">
                © 2024 AI Academic Assistant. All rights reserved.
              </p>
              <p className="text-slate text-xs mt-1">
                Built with AWS Bedrock, Amazon S3, and 5 APIs
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href="#github"
                className="w-10 h-10 bg-black-secondary/80 rounded-full flex items-center justify-center text-silver hover:text-white hover:bg-gold/20 transition-all duration-300 border border-charcoal/30"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#twitter"
                className="w-10 h-10 bg-black-secondary/80 rounded-full flex items-center justify-center text-silver hover:text-white hover:bg-sapphire/20 transition-all duration-300 border border-charcoal/30"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#linkedin"
                className="w-10 h-10 bg-black-secondary/80 rounded-full flex items-center justify-center text-silver hover:text-white hover:bg-emerald/20 transition-all duration-300 border border-charcoal/30"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#email"
                className="w-10 h-10 bg-black-secondary/80 rounded-full flex items-center justify-center text-silver hover:text-white hover:bg-ruby/20 transition-all duration-300 border border-charcoal/30"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* AWS Amplify Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center bg-black-secondary/80 rounded-full px-6 py-3 border border-gold/30">
            <div className="w-3 h-3 bg-gold rounded-full mr-3 animate-pulse"></div>
            <span className="text-gold text-sm font-medium">Optimized for AWS Amplify Deployment</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 