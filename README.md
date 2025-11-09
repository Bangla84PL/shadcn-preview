# SmartCamp.AI - shadcn/ui Component Showcase

A sophisticated, feature-rich dashboard application built with Next.js 16 and shadcn/ui components, showcasing the powerful design capabilities and flexibility of the shadcn component library.

![SmartCamp.AI Dashboard](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)

## Features

### 🎨 Comprehensive Component Showcase
This application demonstrates a wide array of shadcn/ui components including:
- **Forms**: Input fields, textareas, selects, checkboxes, switches
- **Data Display**: Cards, tables, badges, avatars
- **Navigation**: Sidebar navigation, tabs, dropdown menus
- **Feedback**: Dialogs, progress bars, sliders
- **Layout**: Responsive sidebar, header, main content area

### 🌓 Dark/Light Mode
- Full dark and light mode support
- System preference detection
- Smooth theme transitions
- Theme toggle available in the sidebar

### 🎭 Customization Options
Users can personalize the dashboard with:
- **Font Family**: Choose from Inter, Roboto, Poppins, or Montserrat
- **Color Schemes**: 5 different color themes
  - Default Blue
  - Sky Blue
  - Green
  - Purple
  - Orange

### 📱 Responsive Design
- Mobile-first approach
- Collapsible sidebar for mobile devices
- Adaptive layouts for different screen sizes
- Touch-friendly interface

## Tech Stack

- **Framework**: Next.js 16.0.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Theme Management**: next-themes

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shadcn-preview
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
shadcn-preview/
├── app/
│   ├── layout.tsx          # Root layout with theme providers
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── table.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── ... (more components)
│   ├── theme-provider.tsx      # Theme context provider
│   ├── theme-toggle.tsx        # Theme switcher component
│   └── customization-provider.tsx  # Font and color customization
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
└── tailwind.config.js      # Tailwind configuration
```

## Component Highlights

### Dashboard Sections

1. **Stats Cards**: Display key metrics with icons
2. **Customization Panel**: Real-time font and color scheme switching
3. **Overview Tab**: Progress indicators, switches, checkboxes, and activity table
4. **Forms Tab**: Complete contact form with various input types
5. **Data Display Tab**: Badges, dialogs, and button variations

### Key Components Used

- **Button**: Multiple variants (default, outline, ghost, destructive)
- **Card**: Structured content containers with header, content, and footer
- **Input/Textarea**: Form input fields
- **Select**: Dropdown selection menus
- **Tabs**: Tabbed navigation for content organization
- **Table**: Data presentation in tabular format
- **Dialog**: Modal overlays for user interactions
- **Switch/Checkbox**: Toggle controls
- **Progress/Slider**: Visual indicators and controls
- **Badge**: Status and category labels
- **Avatar**: User profile images with fallbacks

## Customization

### Adding New Color Schemes

Edit `components/customization-provider.tsx` and add new color schemes to the `colorSchemes` object:

```typescript
const colorSchemes = {
  yourTheme: {
    primary: "hue saturation lightness",
    primaryForeground: "hue saturation lightness",
  },
}
```

### Adding New Fonts

1. Import the font in `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap');
```

2. Add the font option in `components/customization-provider.tsx`

## License

This project is created for demonstration purposes as part of the SmartCamp.AI component showcase.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - For the amazing component library
- [Radix UI](https://www.radix-ui.com/) - For accessible component primitives
- [Lucide](https://lucide.dev/) - For beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) - For utility-first CSS framework
