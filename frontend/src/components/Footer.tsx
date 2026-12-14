export default function Footer() {
  return (
    <div>
      <div className=" mx-auto">
        <footer className="p-4 bg-white rounded-lg shadow md:px-6 md:py-8 ">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center mb-4 sm:mb-0">
              <span className="self-center text-xl font-semibold whitespace-nowrap">
                Connect with me
              </span>
            </div>
            <ul className="flex flex-wrap items-center mb-6 sm:mb-0">
              <li>
                <a
                  href="https://github.com/oohsai"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-gray-500 hover:underline"
                >
                  Github
                </a>
              </li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}
