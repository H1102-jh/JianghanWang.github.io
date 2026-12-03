import "./globals.css";

export const metadata = {
  title: "Jianghan Wang | Academic Homepage",
  description: "Jianghan Wang studies robot learning, vision-language models, and analog circuit design at the Southern University of Science and Technology.",
  authors: [{ name: "Jianghan Wang" }],
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
