# 🏥 CareLoop AI Healthcare Platform

A comprehensive AI-powered healthcare platform featuring intelligent chat assistants, video avatars, and a complete patient portal system. Built with React, TypeScript, and cutting-edge AI technologies.

![Healthcare Platform](https://img.shields.io/badge/Healthcare-AI%20Platform-blue)
![React](https://img.shields.io/badge/React-18.0+-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0+-06B6D4?logo=tailwindcss)

## 🌟 Features

### 🤖 AI Chat Assistant
- **Intelligent Healthcare Chat**: Powered by Llama 3.1 8B model
- **Voice Integration**: Speech-to-text input and ElevenLabs text-to-speech output
- **Streaming Responses**: Real-time AI conversation with typing indicators
- **Medical Context**: Specialized AI doctor persona for healthcare guidance

### 🎥 AI Video Avatars
- **Realistic Video Conversations**: Powered by Tavus Conversational Video Interface (CVI)
- **AI Medical Office Assistant**: Video-based healthcare assistant with comprehensive patient data access
- **Natural Interactions**: Lifelike avatar conversations for enhanced user experience

### 👥 Patient Portal
- **Complete Healthcare Dashboard**: Comprehensive patient information management
- **Appointment Management**: Schedule, view, and manage healthcare appointments
- **Health Records**: Upload, view, and manage medical documents and test results
- **Billing Integration**: View outstanding balances and payment history
- **Care Timeline**: Track healthcare journey and treatment progress
- **Messaging System**: Secure communication with healthcare providers

### 🧠 AI Medical Office Assistant (MOA)
- **Comprehensive Patient Context**: Access to appointments, health records, billing, and medications
- **Appointment Scheduling**: Help schedule and manage healthcare appointments
- **Health Record Interpretation**: Explain lab results and test outcomes
- **Billing Support**: Assist with insurance questions and payment plans
- **Intake Form Management**: Help complete pre-visit forms and gather symptoms
- **Care Coordination**: Coordinate between different healthcare providers

## 🚀 Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS with custom design system
- **AI Models**: 
  - Llama 3.1 8B Instruct (Chat)
  - ElevenLabs (Text-to-Speech)
  - Tavus (Video Avatars)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Hooks

## 📋 Prerequisites

- Node.js 18+ and npm
- Modern web browser with microphone and camera support
- API keys for external services (see configuration section)

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/careloop-ai-healthcare.git
   cd careloop-ai-healthcare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoints and keys** (see Configuration section below)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### Required API Configurations

1. **Llama Model Endpoint**
   - Update the endpoint in `src/components/AIChat.tsx` and `src/components/AIHealthAssistant.tsx`
   - Default: `http://54.204.194.85/v1/chat/completions`
   - Model: `modularai/Llama-3.1-8B-Instruct-GGUF`

2. **ElevenLabs API Key**
   - Add your ElevenLabs API key in the voice components
   - Used for text-to-speech functionality

3. **Tavus API Key**
   - Configure your Tavus API key in `src/components/AIMedicalOfficeAssistant.tsx`
   - Used for video avatar conversations

### Proxy Configuration
The app includes proxy settings in `vite.config.ts` to handle CORS issues:
```typescript
proxy: {
  '/api/llama': {
    target: 'http://54.204.194.85',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/llama/, '/v1')
  },
  '/api/tavus': {
    target: 'https://tavusapi.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/tavus/, '')
  }
}
```

## 🎯 Usage Guide

### 🔍 Navigation Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with feature overview |
| `/chat` | Standalone AI chat interface with voice |
| `/doctor` | AI Medical Office Assistant with video |
| `/patient/*` | Complete patient portal (requires login) |
| `/clinical/*` | Clinical dashboard (requires login) |

### 👤 Patient Portal Features

1. **Login**: Use the patient login to access the portal
2. **Dashboard**: Overview of health status and quick actions
3. **AI MOA**: Click "AI MOA" in navigation for video assistant
4. **Messages**: Access AI chat assistant for text/voice conversations
5. **Appointments**: Manage healthcare appointments
6. **Records**: Upload and view medical documents
7. **Billing**: View and manage healthcare expenses

### 🤖 AI Assistant Capabilities

**Chat Assistant**:
- Ask medical questions
- Get health advice and information
- Use voice input for hands-free interaction
- Receive spoken responses

**Video MOA**:
- Schedule appointments
- Review test results
- Get billing support
- Complete intake forms
- Coordinate care between providers

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── AIChat.tsx           # Enhanced chat with voice
│   ├── AIHealthAssistant.tsx # Basic health assistant
│   ├── AIMedicalOfficeAssistant.tsx # Video MOA
│   ├── PatientPortal.tsx    # Patient portal routing
│   ├── PatientMessages.tsx  # Messages with chat integration
│   ├── PatientDashboard.tsx # Patient dashboard
│   └── ...                 # Other components
├── hooks/               # Custom React hooks
├── types/              # TypeScript type definitions
└── styles/             # CSS and styling files
```

## 🔒 Security & Privacy

- All patient data is mocked for demonstration purposes
- In production, implement proper authentication and authorization  
- Ensure HIPAA compliance for healthcare data handling
- Use secure API endpoints and encrypt sensitive data

## 🌐 Browser Support

- Chrome 90+ (recommended for optimal voice features)
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: Microphone and camera permissions required for voice and video features.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Key Development Notes

- Uses Vite for fast development and hot module replacement
- TailwindCSS for styling with custom design system
- TypeScript for type safety
- Modern React patterns with hooks and functional components

## 🔮 Future Enhancements

- [ ] Real-time notifications for appointments and messages
- [ ] Integration with actual EHR systems
- [ ] Mobile app development
- [ ] Advanced AI diagnostics
- [ ] Telemedicine video calls
- [ ] Wearable device integration
- [ ] Multi-language support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Llama](https://llama.meta.com/) for the AI language model
- [ElevenLabs](https://elevenlabs.io/) for text-to-speech technology
- [Tavus](https://www.tavus.io/) for video avatar technology
- [Lucide](https://lucide.dev/) for the beautiful icons
- [TailwindCSS](https://tailwindcss.com/) for the styling framework

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**⚡ Built with passion for healthcare innovation and AI technology** 