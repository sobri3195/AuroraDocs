# AuroraDocs - AI-Powered Document Management System

A modern, feature-rich document management platform built with React.js, powered by AI capabilities from OpenAI and Google Gemini.

## 🚀 Features

### 🧠 AI-Powered Document Generation
- Generate documents using GPT-4 or Google Gemini
- Real-time streaming text generation
- Customizable tone, language, and content length
- Multiple document types (articles, reports, emails, etc.)

### 🔍 Deep Document Search
- Full-text search with debounced input
- Highlighted search results
- Advanced filtering options

### 🧾 Document Viewer & Preview
- Support for PDF, Office documents, images, and videos
- Multi-tab interface (Preview, Metadata, Version History, Audit Trail)
- Responsive design

### 🔄 Workflow Automation
- Visual workflow builder with drag-and-drop
- Create automated approval processes
- Custom conditions and notifications

### 🔐 Secure Document Sharing
- Encrypted share links
- Password protection
- Expiration dates
- Permission controls

### 📅 Automated Reminder Scheduler
- Schedule reminders with flexible frequencies
- Email and in-app notifications
- Custom reminder messages

### 🗃️ Document Version Control
- Track all document versions
- Compare versions
- Restore previous versions
- Detailed change logs

### 🖊️ Digital Signature
- Draw signatures
- Type signatures with custom fonts
- Upload signature images

### 📊 Audit Trail
- Complete activity logging
- Filter by date, user, and action
- Export audit reports

### 🌍 Multi-Language Support
- English and Indonesian (extensible)
- Real-time language switching
- i18n ready

### 🎨 Dark Mode & Theming
- Light and dark themes
- Persistent theme preferences
- Smooth transitions

## 🛠️ Tech Stack

- **Frontend**: React.js 19 + Vite
- **Styling**: TailwindCSS + Material UI
- **State Management**: Zustand
- **Routing**: React Router v7
- **AI Integration**: OpenAI SDK + Google Gemini SDK
- **Storage**: AWS S3 (configured)
- **Authentication**: JWT
- **Internationalization**: i18next

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/sobri3195/AuroraDocs.git
cd AuroraDocs
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_AWS_REGION=us-east-1
VITE_AWS_BUCKET=your_bucket_name
VITE_AWS_ACCESS_KEY_ID=your_aws_access_key
VITE_AWS_SECRET_ACCESS_KEY=your_aws_secret_key
```

5. Start the development server:
```bash
npm run dev
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── AIGenerator/    # AI content generation
│   ├── SearchBar/      # Search functionality
│   ├── DocumentPreview/ # Document viewer
│   ├── WorkflowBuilder/ # Workflow automation
│   ├── ShareModal/     # Sharing functionality
│   ├── SignaturePad/   # Digital signatures
│   ├── ReminderScheduler/ # Reminder management
│   ├── VersionTimeline/ # Version control
│   ├── AuditLogTable/  # Audit trail
│   ├── Layout/         # App layout
│   └── common/         # Common components
├── pages/              # Page components
│   ├── Dashboard/
│   ├── Documents/
│   ├── AITools/
│   └── Auth/
├── services/           # API services
├── store/              # Zustand stores
├── hooks/              # Custom hooks
├── utils/              # Utility functions
├── config/             # Configuration files
└── locales/            # Translation files
```

## 🎯 Usage

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 🔧 Configuration

### API Configuration
Edit `src/config/api.config.js` to customize:
- API endpoints
- Timeout settings
- AI model preferences
- AWS settings
- File upload limits

### Theme Configuration
Edit `tailwind.config.js` to customize:
- Color schemes
- Typography
- Spacing
- Animations

## 🌐 Backend API

This frontend expects a Laravel 11 backend API with the following endpoints:

### Authentication
- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `GET /api/auth/user`

### Documents
- `GET /api/documents` - List all documents
- `GET /api/documents/:id` - Get single document
- `POST /api/documents` - Create document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document
- `POST /api/documents/upload` - Upload file
- `GET /api/documents/search` - Search documents
- `GET /api/documents/:id/versions` - Get version history
- `POST /api/documents/:id/share` - Share document
- `GET /api/documents/:id/audit` - Get audit log

## 🚀 Performance Optimizations

- **Lazy Loading**: Components loaded on demand
- **Code Splitting**: Optimized bundle sizes
- **Infinite Scroll**: Efficient list rendering
- **Debounced Search**: Reduced API calls
- **Skeleton Loading**: Better perceived performance
- **PWA Ready**: Installable and offline-capable

## 🔒 Security Features

- JWT authentication
- Encrypted share links (AES encryption)
- Password-protected documents
- IP address tracking in audit logs
- Secure file uploads with validation

## 📱 Responsive Design

Fully responsive design that works seamlessly across:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

ISC License

## 👥 Author

Built with ❤️ by the AuroraDocs team

## 🙏 Acknowledgments

- OpenAI for GPT models
- Google for Gemini AI
- React team for the amazing framework
- All open-source contributors

---

For more information, visit [https://github.com/sobri3195/AuroraDocs](https://github.com/sobri3195/AuroraDocs)
