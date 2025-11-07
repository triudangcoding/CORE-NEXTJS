export default function PostLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="container mx-auto max-w-3xl px-4 py-8">
      {children}
    </section>
  );
}


