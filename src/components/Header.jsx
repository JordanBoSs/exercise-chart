function Header() {
  return (
    <header className="w-full flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-lg font-bold">Home</h1>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <a className="text-white hover:text-gray-300" href="/">
              Home
            </a>
          </li>
          <li>
            <a className="text-white hover:text-gray-300" href="/about">
              About
            </a>
          </li>
          <li>
            <a className="text-white hover:text-gray-300" href="/stats">
              Stats
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
