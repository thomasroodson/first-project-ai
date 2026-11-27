import "./globals.css";

export const metadata = {
  title: "Jogo da Memória — Turma da Mônica Toy",
  description: "Um jogo da memória com personagens em pixel art.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
