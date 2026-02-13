# Timezone Converter

A modern, responsive timezone conversion application built with React, TypeScript, and Vite.

![Timezone Converter](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple)

## Features

- 🌍 **Multiple Timezones** - Convert between 10 major world timezones
- 🔄 **Real-time Conversion** - Instant conversion as you type
- 🔍 **Search** - Filter timezones by name or continent
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🕐 **DST Support** - Automatically handles Daylight Saving Time
- 🔀 **Swap Timezones** - Quick swap between source and target

## Available Timezones

| Continent | Timezones |
|-----------|-----------|
| Europe | Paris, London, Berlin |
| Asia | Bangkok, Tokyo, Dubai |
| America | New York, Los Angeles |
| Oceania | Sydney |
| Africa | Cairo |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd timezone-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Docker

### Using Docker Compose (Recommended)

```bash
docker-compose up -d --build
```

The application will be available at `http://localhost:3000`

### Using Docker directly

```bash
# Build the image
docker build -t timezone-app .

# Run the container
docker run -p 3000:80 timezone-app
```

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Intl API** - Native browser timezone support

## How It Works

The application uses the browser's native `Intl.DateTimeFormat` API for timezone conversions. This provides:

- Accurate timezone data without external dependencies
- Automatic Daylight Saving Time handling
- Support for all IANA timezone identifiers

### Key Functions

- `getTimezoneOffsetMinutes()` - Calculates the UTC offset for any timezone at a specific date
- `convertTimeZone()` - Converts a date/time from one timezone to another
- `formatDateTimeLocal()` - Formats dates for the datetime-local input

## Project Structure

```
timezone-app/
├── src/
│   ├── App.tsx        # Main application component
│   ├── App.css        # Application styles
│   ├── main.tsx       # Entry point
│   └── index.css      # Global styles
├── public/            # Static assets
├── Dockerfile         # Docker configuration
├── nginx.conf         # Nginx server configuration
├── docker-compose.yml # Docker Compose configuration
└── package.json       # Dependencies and scripts
```

## License

MIT
