export default function Layout(props: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto min-h-screen max-w-7xl px-4 py-2">
        {props.children}
      </div>
    </main>
  );
}
