
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-white shadow px-6 py-3">
      {/* Logo */}
      <div className="flex items-center gap-2 font-bold text-xl">
        <span className="text-blue-500">Shadir</span>
        <span className="text-gray-700">Creative Suite</span>
      </div>

      {/* Center Menu */}
      <ul className="flex gap-6 text-gray-700">
        <li className="hover:text-blue-500 cursor-pointer">Home</li>
        <li className="hover:text-blue-500 cursor-pointer">Projects</li>
        <li className="hover:text-blue-500 cursor-pointer">Templates</li>
        <li className="hover:text-blue-500 cursor-pointer">AI Tools</li>
      </ul>

      {/* Right Icons */}
      <div className="flex gap-4 items-center">
        <button className="hover:text-blue-500">🔍</button>
        <button className="hover:text-blue-500">☰</button>
      </div>
    </nav>
  );
}
