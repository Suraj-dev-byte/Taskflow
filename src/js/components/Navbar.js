

export function navbar() {
  const header = document.querySelector("header");
  header.innerHTML = `
    <nav class="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      aria-label="Primary">
      <a href="#"
        class="inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 text-[18px] font-bold tracking-tight text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
        aria-label="TaskFlow home">
        <span class="logo-mark" aria-hidden="true"></span>
        <span>TaskFlow</span>
      </a>

      <button id="menu-toggle" type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#111827] transition-colors hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:hidden"
        aria-controls="primary-menu" aria-expanded="false" aria-label="Open navigation menu">
        <span class="hamburger" aria-hidden="true"></span>
      </button>

      <ul id="primary-menu"
        class="hidden max-md:absolute max-md:top-full max-md:right-0 max-md:left-0 max-md:flex-col max-md:gap-1 max-md:border-b max-md:border-[#E5E7EB] max-md:bg-white max-md:px-4 max-md:pt-3 max-md:pb-4 max-md:shadow-sm sm:max-md:px-6 md:flex md:flex-1 md:flex-row md:items-center md:gap-8">
        <li class="md:ml-auto">
          <a href="#features"
            class="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:min-h-0 md:px-1 md:py-1 md:hover:bg-transparent">
            Features
          </a>
        </li>
        <li>
          <a href="#about"
            class="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:min-h-0 md:px-1 md:py-1 md:hover:bg-transparent">
            About
          </a>
        </li>
        <li class="md:mr-auto">
          <a href="#contact"
            class="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:min-h-0 md:px-1 md:py-1 md:hover:bg-transparent">
            Contact
          </a>
        </li>
        <li class="max-md:mt-2 max-md:border-t max-md:border-[#E5E7EB] max-md:pt-3 md:-mr-5">
          <a href="#login"
            class="flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#D1D5DB] bg-white px-4 py-1.5 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[#9CA3AF] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:min-h-0 md:w-auto">
            Login
          </a>
        </li>
        <li class="max-md:mt-2">
          <a href="#get-started"
            class="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#4F46E5] px-4 py-1.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.2)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none md:min-h-0 md:w-auto">
            Get Started
          </a>
        </li>
      </ul>
    </nav>
  `;
}



export function hamburgerLogic() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryMenu = document.getElementById("primary-menu");
  const desktopQuery = window.matchMedia("(min-width: 768px)");

  function setMenuOpen(isOpen) {
    primaryMenu.classList.toggle("hidden", !isOpen);
    primaryMenu.classList.toggle("flex", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  }

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  primaryMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!desktopQuery.matches) setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !desktopQuery.matches &&
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) setMenuOpen(false);
  });
}


