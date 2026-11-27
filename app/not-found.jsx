export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy-950 px-6 text-center text-white">
      <div>
        <p className="font-display text-8xl font-semibold text-gold-400">404</p>
        <p className="mt-4 text-white/70">This page could not be found.</p>
        <a href="/" className="mt-8 inline-block rounded-full bg-gold-400 px-6 py-3 font-semibold text-navy-950">Back to home</a>
      </div>
    </main>
  );
}
