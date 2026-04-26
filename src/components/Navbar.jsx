export default function Navbar() {
  return (
    <nav className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between">
        <h1 className="font-bold text-xl">Starter</h1>
        <div className="flex gap-6">
          <span>Home</span>
          <span>About</span>
        </div>
      </div>
    </nav>
  );
}
