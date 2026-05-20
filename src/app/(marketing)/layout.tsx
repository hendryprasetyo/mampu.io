export default function Layout(props: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        {props.children}
      </div>
    </main>
  );
}
