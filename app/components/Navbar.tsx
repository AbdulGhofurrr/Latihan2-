import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-gray-200 px-4 lg:px-6 py-2.5">
      <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
        <Link href="/" className="flex items-center">
          <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
            Praktikum
          </span>
        </Link>
        <div className="hidden w-full lg:flex lg:w-auto">
          <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
            <li>
              <Link href="/" className="block py-2 pr-4 pl-3 text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/blog/1" className="block py-2 pr-4 pl-3 text-white">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/about" className="block py-2 pr-4 pl-3 text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="block py-2 pr-4 pl-3 text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
