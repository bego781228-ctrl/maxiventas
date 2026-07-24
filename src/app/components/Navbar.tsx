export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between shadow-md">
      <span className="text-xl font-bold tracking-tight">Cerreme</span>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium hidden sm:inline">Avatar</span>
        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-semibold">
          A
        </div>
      </div>
    </nav>
  );
}
