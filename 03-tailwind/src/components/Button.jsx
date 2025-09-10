export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-md transition duration-200"
    >
      {children}
    </button>
  );
}
