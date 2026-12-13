import "./globals.css";

export const metadata = {
  title: "Testa Aí Board, treino de QA na prática",
  description:
    "Plataforma gratuita do Testa ai QA para treinar o dia a dia de qualidade de software, sozinho ou em equipe, com cards de texto e quadro de tarefas estilo empresa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
