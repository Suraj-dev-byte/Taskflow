


export function footer() {
  const footer = document.querySelector('footer')
  footer.innerHTML = `  <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:gap-8 lg:px-8">
      <!-- Brand Logo -->
      <a href="#" aria-label="TaskFlow home"
        class="inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 text-[16px] font-bold tracking-tight text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
        <span class="logo-mark" aria-hidden="true"></span>
        <span>TaskFlow</span>
      </a>

      <!-- Footer Navigation Links -->
      <nav aria-label="Footer">
        <ul class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#4B5563]">
          <li>
            <a href="#features"
              class="rounded-sm px-1 py-1 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
              Features
            </a>
          </li>
          <li>
            <a href="#about"
              class="rounded-sm px-1 py-1 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
              About
            </a>
          </li>
          <li>
            <a href="#contact"
              class="rounded-sm px-1 py-1 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
              Contact
            </a>
          </li>
          <li>
            <a href="#privacy"
              class="rounded-sm px-1 py-1 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
              Privacy
            </a>
          </li>
          <li>
            <a href="#terms"
              class="rounded-sm px-1 py-1 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
              Terms
            </a>
          </li>
        </ul>
      </nav>

      <!-- Copyright Notice -->
      <p class="shrink-0 text-sm text-[#4B5563]">
        &copy; 2026 TaskFlow. All rights reserved.
      </p>
    </div>`
}

