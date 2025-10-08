function NavBar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4 p-4">
        {/* Logo */}
        <a href="https://flowbite.com/" className="flex items-center gap-3">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="Flowbite Logo"
          />
          <span className="text-2xl font-semibold whitespace-nowrap text-black">
            Flowbite
          </span>
        </a>

        {/* Search Bar */}
        <div className="flex-1 flex justify-center">
          <form className="w-full max-w-lg">
            <label htmlFor="default-search" className="sr-only">
              Search
            </label>
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                id="default-search"
                className="block w-full h-[40px] pl-10 pr-10 text-base text-gray-900 rounded-full bg-white focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                placeholder="Colorful patterned puffer jackets"
                required
                style={{
                  borderTop: "2.5px solid #7ecbff", // light blue
                  borderRight: "2.5px solid #b39ddb", // light purple/violet
                  borderBottom: "2.5px solid orange", // orange
                  borderLeft: "2.5px solid #00bfae", // cyan/teal
                }}
              />
              {/* Clear button (optional) */}
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* User & Cart */}
        <div className="flex items-center gap-4">
          <a href="#">
            <button
              type="button"
              className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300"
              id="user-menu-button"
              aria-expanded="false"
              data-dropdown-toggle="user-dropdown"
              data-dropdown-placement="bottom"
            >
              <span className="sr-only">Open user menu</span>
              <img
                className="w-10 h-10 p-1 rounded-full ring-2 ring-gray-300"
                src="/docs/images/people/profile-picture-5.jpg"
                alt="Bordered avatar"
              />
            </button>
          </a>
          <a href="#" className="flex items-center">
            <button className="bg-white w-24 h-[40px] hover:bg-blue-100 hover:rounded-[9px] text-black flex items-center justify-center gap-2 transition-all shadow-sm">
              <i className="bi bi-cart text-xl"></i>
              <span>cart</span>
            </button>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
