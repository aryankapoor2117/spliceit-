# SpliceIt

**Split bills, not friendships.**

A beautifully simple web app for splitting restaurant bills. Upload a receipt, tap what you had, and instantly see what you owe.

## Features

- **Privacy-First**: All OCR processing happens locally in your browser. No data is uploaded to any server.
- **Effortless**: Drag & drop or snap a photo of your receipt
- **Smart Parsing**: Automatically extracts items, prices, tax, and tip
- **Fair Split**: Proportionally distributes tax and tip based on what you ordered
- **Beautiful Design**: Inspired by Apple's design philosophy - simple, elegant, intuitive

## How It Works

1. **Upload** - Drop a receipt image or take a photo
2. **Review** - See extracted items and prices
3. **Select** - Tap the items you ordered
4. **Calculate** - Instantly see your share including proportional tax & tip
5. **Pay** - Send the exact amount to whoever paid the bill

## Tech Stack

- **React** + **TypeScript** + **Vite** - Fast, modern development
- **Tailwind CSS** - Beautiful, consistent design
- **Tesseract.js** - Client-side OCR (privacy-first)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Design Philosophy

> "Simple can be harder than complex... But it's worth it in the end because once you get there, you can move mountains." - Steve Jobs

SpliceIt follows these principles:

- **One action at a time** - Clear, focused flow
- **No manual needed** - Intuitive from first glance
- **Beautiful, not just functional** - Every pixel matters
- **Remove friction** - Each step flows naturally to the next
- **Mobile-first** - People split bills on their phones

## Privacy

Your receipt images are processed entirely in your browser using Tesseract.js. Nothing is uploaded to any server. Your financial data stays private.

## License

MIT
