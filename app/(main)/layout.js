import Nav from "@/components/Nav";

export default function MainLayout({ children }) {
  return (
    <>
      <Nav/>
      <main className="min-h-screen">{children}</main>
    </>
  );
}