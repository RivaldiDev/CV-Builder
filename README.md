# CV Builder

A modern, professional CV/Resume builder built with Next.js 14, TypeScript, and Tailwind CSS.

![CV Builder Preview](preview.png)

## Features

- ✨ **Multiple Templates**: Choose from ATS-friendly, Creative, or Standard layouts
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 📄 **Export Options**: Download your CV as PDF or DOCX
- 🎨 **Live Preview**: See changes in real-time
- 💾 **Section Management**: Add/remove optional sections as needed
- 🎯 **ATS Optimized**: ATS template designed to pass applicant tracking systems

## Templates

### Standard Template
Professional blue-accented layout with clean typography.

### ATS Friendly Template  
Simple, clean format optimized for applicant tracking systems. No graphics, easily parseable.

### Creative Template
Modern two-column design with gradient sidebar and skill progress bars.

## Sections Included

- Personal Details
- Contact Information
- Professional Summary
- Work Experience
- Education
- Skills (with proficiency levels)
- Certifications
- Courses
- Languages
- Links (Portfolio, GitHub, etc.)
- Hobbies & Interests
- References
- Internships

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PDF Export**: jsPDF
- **DOCX Export**: docx library
- **State Management**: React Context

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/RivaldiDev/CV-Builder.git

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

This project is ready for deployment on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/RivaldiDev/CV-Builder)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page
│   └── globals.css     # Global styles
├── components/
│   ├── forms/          # Form components for each CV section
│   ├── templates/      # CV template components
│   ├── export/         # PDF & DOCX generators
│   ├── preview/        # CV preview component
│   ├── layout/         # Header & Sidebar
│   └── ui/             # Reusable UI components
├── context/
│   └── CVContext.tsx   # Global state management
└── lib/
    ├── types.ts        # TypeScript interfaces
    └── utils.ts        # Utility functions
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
