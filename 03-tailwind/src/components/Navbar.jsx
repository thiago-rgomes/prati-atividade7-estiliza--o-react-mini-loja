export default function Navbar({ cartCount, toggleTheme, dark }) {
  return (
    <nav className="fixed top-0 left-0 right-0 flex justify-between items-center bg-white dark:bg-gray-800 shadow-md p-4 z-10 transition-colors duration-300">
      <div className="font-bold text-xl">🛍️ Shop</div>
      <div className="flex gap-4 items-center">
        <button
          onClick={toggleTheme}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition duration-200"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
        <button className="relative text-2xl">
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
