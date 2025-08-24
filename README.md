# AWS AI Academic Assistant

A professional, modern, and responsive frontend web application for an AI-powered academic study assistant built with AWS services.

## 🚀 Features

- **AI-Powered Learning**: Leverages AWS Bedrock for intelligent content analysis
- **Secure File Storage**: Amazon S3 integration for document uploads and management
- **Smart Content Processing**: Automatic summarization, quiz generation, and flashcard creation
- **External API Integration**: Connects with 5 external APIs for comprehensive learning resources
- **Responsive Design**: Mobile-first approach with modern UI/UX principles
- **AWS Optimized**: Built for seamless deployment on AWS Amplify

## 🏗️ Architecture

### Frontend Technologies
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, customizable icons

### AWS Services Integration
- **Amazon S3** - Secure file storage and management
- **AWS Bedrock** - AI model access and content processing
- **AWS Lambda** - Serverless backend processing
- **Amazon DynamoDB** - Data persistence and management
- **API Gateway** - External API integrations

### External API Integrations
- YouTube API - Video content recommendations
- Medium API - Article suggestions
- Coursera API - Course recommendations
- Spotify API - Educational podcast content
- Additional learning platform API

## 🎨 Design Features

### Color Palette
- **AWS Blue**: #232F3E (Primary)
- **AWS Orange**: #FF9900 (Accent)
- **Light Blue**: #37475A (Secondary)
- **White & Gray**: Clean, professional backgrounds

### UI Components
- Hero section with AWS-themed gradient background
- Drag-and-drop file upload with S3 integration
- Interactive AI feature cards with hover animations
- Tabbed results section for different content types
- Professional footer with AWS branding

### Responsive Design
- Mobile-first approach
- Breakpoint-responsive layouts
- Touch-friendly interactions
- Optimized for all device sizes

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Local Development
```bash
# Clone the repository
git clone <repository-url>
cd aws-ai-academic-assistant

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

### Build for Production
```bash
# Create production build
npm run build

# The build folder will contain optimized files for deployment
```

## 🚀 AWS Deployment

### AWS Amplify Deployment
1. Connect your GitHub repository to AWS Amplify
2. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: build
       files:
         - '**/*'
   ```
3. Deploy and enjoy automatic CI/CD

### Environment Variables
Set the following environment variables in AWS Amplify:
```bash
REACT_APP_AWS_REGION=us-east-1
REACT_APP_S3_BUCKET=your-s3-bucket-name
REACT_APP_API_ENDPOINT=your-api-gateway-url
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── HeroSection.js   # Landing hero with AWS branding
│   ├── UploadSection.js # File upload with S3 integration
│   ├── AIFeaturesSection.js # AI capabilities showcase
│   ├── ResultsSection.js    # AI-generated content tabs
│   └── Footer.js       # Footer with AWS information
├── App.js              # Main application component
├── index.js            # React entry point
└── index.css           # Global styles and Tailwind imports

public/                 # Static assets
├── index.html          # Main HTML file
└── manifest.json       # PWA manifest

tailwind.config.js      # Tailwind CSS configuration
postcss.config.js       # PostCSS configuration
package.json            # Dependencies and scripts
```

## 🎯 Key Features Implementation

### File Upload System
- Drag-and-drop interface
- File type validation
- Upload progress tracking
- S3 integration ready

### AI Content Generation
- Content summarization
- Quiz question generation
- Learning recommendations
- Flashcard creation

### Responsive Design
- Mobile-first approach
- CSS Grid and Flexbox layouts
- Tailwind utility classes
- Smooth animations

## 🔧 Customization

### Colors and Branding
Modify `tailwind.config.js` to customize the AWS color scheme:
```javascript
colors: {
  'aws-blue': '#232F3E',
  'aws-orange': '#FF9900',
  // Add your custom colors
}
```

### Component Styling
All components use Tailwind CSS classes and can be easily customized by modifying the className props.

### AWS Service Integration
Update the AWS service configurations in the components to match your specific AWS setup.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the AWS documentation for service-specific questions

## 🔮 Future Enhancements

- Real-time collaboration features
- Advanced AI model integration
- Mobile app development
- Enhanced analytics dashboard
- Multi-language support
- Advanced security features

---

**Built with ❤️ using AWS services and modern web technologies** 