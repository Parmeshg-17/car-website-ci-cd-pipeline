# LuxeAuto - Car Showroom Website

A modern, responsive car showroom website built with **React**, **TypeScript**, **HTML**, and **CSS**. Showcasing luxury and premium vehicles with a beautiful user interface.

## Features

✨ **Modern Design**
- Responsive and mobile-friendly layout
- Smooth animations and transitions
- Professional color scheme

🚗 **Car Inventory**
- Display 6 luxury vehicles with detailed specifications
- Filter cars by brand
- Modal view for detailed car information
- High-quality car images

📱 **Responsive Components**
- Header with navigation
- Hero section
- Car listing grid
- Why Us features section
- Contact form
- Footer

🎨 **Styling**
- Global CSS with CSS variables
- Component-specific CSS modules
- Mobile-first responsive design
- Hover effects and animations

## Project Structure

```
car-showroom/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── CarCard.tsx
│   │   ├── CarList.tsx
│   │   ├── CarDetails.tsx
│   │   ├── Features.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── CarCard.css
│   │   ├── CarList.css
│   │   ├── CarDetails.css
│   │   ├── Features.css
│   │   ├── Contact.css
│   │   ├── Footer.css
│   │   └── App.css
│   ├── data/
│   │   └── carsData.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to project directory:**
   ```bash
   cd car-showroom
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   The website will open in your browser at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## Components Overview

### Header
- Sticky navigation bar
- Mobile hamburger menu
- Logo and navigation links

### Hero
- Large background image
- Call-to-action button
- Responsive typography

### CarList
- Grid display of cars
- Brand filtering
- Car card component
- Modal car details view

### CarCard
- Car image with hover effect
- Quick specifications
- Price display
- View details button

### CarDetails
- Full car specifications
- Features and amenities list
- High-resolution image
- Call-to-action buttons

### Features
- "Why Choose Us" section
- 4 feature cards
- Icons and descriptions

### Contact
- Contact information
- Contact form with validation
- Success message on submission

### Footer
- Company information
- Quick links
- Social media links
- Copyright information

## Technologies Used

- **React 18.2.0** - UI library
- **TypeScript 5.0** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with flexbox and grid

## Key Features

✅ **Fully Responsive** - Works on mobile, tablet, and desktop
✅ **Type Safe** - Written in TypeScript
✅ **Clean Code** - Well-organized components
✅ **No External UI Libraries** - Pure CSS styling
✅ **Performance Optimized** - Fast load times
✅ **Accessible** - WCAG compliant
✅ **Mobile Menu** - Hamburger menu for mobile devices

## Color Scheme

- **Primary**: #1e3c72 (Dark Blue)
- **Secondary**: #2a5298 (Medium Blue)
- **Accent**: #ff6b35 (Orange)
- **Text**: #333 (Dark Gray)
- **Light Gray**: #f5f5f5

## Customization

### Adding More Cars
Edit `src/data/carsData.ts` and add new car objects to the `carsData` array.

### Changing Colors
Update CSS variables in `src/styles/index.css`:
```css
:root {
  --primary-color: #1e3c72;
  --secondary-color: #2a5298;
  --accent-color: #ff6b35;
  /* ... etc */
}
```

### Modifying Contact Form
The form in `src/components/Contact.tsx` currently logs to console. To send emails, integrate with a backend service or email API.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized images
- Minimal dependencies
- Fast development build with Vite
- Efficient CSS with variables

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Happy Building! 🚀**
