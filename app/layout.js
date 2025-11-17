export const metadata = {
  title: "Student App",
  description: "Student CRUD App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
