
export function notFoundPage() {
  const mainContent = document.getElementById('main-content').innerHTML = `
      <div class="flex min-h-[calc(100vh-7rem)] items-center justify-center py-4">
      <!-- Centered 404 Card -->
      <section aria-labelledby="not-found-heading"
        class="w-full max-w-xl rounded-2xl border border-[#E5E7EB] bg-white px-6 py-10 text-center shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:px-10 sm:py-12">
        <!-- Decorative Pure-CSS Illustration -->
        <span aria-hidden="true" class="error-illustration">
          <span class="error-window">
            <span class="error-window-bar">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span class="error-window-body">
              <span class="error-card-solid"></span>
              <span class="error-card-dashed"></span>
            </span>
          </span>
          <span class="error-magnifier"></span>
        </span>

        <!-- Error Code Badge -->
        <p class="mt-6">
          <span class="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold tracking-wide text-[#4338CA] uppercase">
            Error 404
          </span>
        </p>

        <!-- Primary Heading -->
        <h1 id="not-found-heading" class="mt-3 text-5xl font-bold tracking-tight text-[#111827] sm:text-6xl">
          404
          <span class="mt-2 block text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
            Page not found
          </span>
        </h1>

        <!-- Supporting Message -->
        <p class="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <!-- Primary Recovery Actions -->
        <ul class="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <li>
            <a href="#/dashboard"
              class="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none sm:w-auto">
              Back to Dashboard
            </a>
          </li>
          <li>
            <a href="#/my-tasks"
              class="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#9CA3AF] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none sm:w-auto">
              Go to My Tasks
            </a>
          </li>
        </ul>

        <!-- Quick Navigation Links -->
        <nav aria-label="Quick links" class="mt-8 border-t border-[#E5E7EB] pt-5">
          <ul class="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-sm">
            <li class="text-[#4B5563]">Quick links:</li>
            <li>
              <a href="#/dashboard"
                class="rounded-sm font-medium text-[#4F46E5] transition-colors hover:text-[#4338CA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Dashboard
              </a>
            </li>
            <li aria-hidden="true" class="text-[#9CA3AF]">&middot;</li>
            <li>
              <a href="#/my-tasks"
                class="rounded-sm font-medium text-[#4F46E5] transition-colors hover:text-[#4338CA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                My Tasks
              </a>
            </li>
            <li aria-hidden="true" class="text-[#9CA3AF]">&middot;</li>
            <li>
              <a href="#/projects"
                class="rounded-sm font-medium text-[#4F46E5] transition-colors hover:text-[#4338CA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Projects
              </a>
            </li>
            <li aria-hidden="true" class="text-[#9CA3AF]">&middot;</li>
            <li>
              <a href="#/activity"
                class="rounded-sm font-medium text-[#4F46E5] transition-colors hover:text-[#4338CA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Activity
              </a>
            </li>
          </ul>
        </nav>
      </section>
      </div>
  `
}