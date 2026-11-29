export default function NavBar({ children, onClick, className = "", type = "button" }) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={`px-6 py-3 rounded-2xl text-md font-medium cursor-pointer ${className}`}
      >
        {children}
      </button>
    );
  }
  