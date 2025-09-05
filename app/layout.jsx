import './globals.css';

export const metadata = {
  title: 'AI Image Generator',
  description: 'Generate stunning AI images using Hugging Face models',
  keywords: 'AI, image generation, artificial intelligence, art, creativity',
  authors: [{ name: 'AI Image Generator' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
