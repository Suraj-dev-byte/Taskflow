
export function projectUI() {
  const mainContent = document.getElementById('main-content').innerHTML = `
   
      <!-- Page Header -->
      <header class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2.5">
            <h1 class="text-2xl font-bold tracking-tight text-[#111827] sm:text-[26px]">
              Projects
            </h1>
            <span class="rounded-full bg-[#E5E7EB] px-2.5 py-0.5 text-xs font-medium text-[#374151]">
              6 projects
            </span>
          </div>
          <p class="mt-1 text-sm text-[#4B5563]">
            Manage active initiatives, track progress, and monitor delivery timelines.
          </p>
        </div>

        <button type="button"
          class="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none">
          <span aria-hidden="true" class="text-base leading-none">+</span>
          <span>Create Project</span>
        </button>
      </header>

      <!-- Search, Status Filter & Sort Toolbar (UI placeholders; wire logic later in JS) -->
      <form role="search" aria-label="Filter projects"
        class="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
        <!-- Project Search Input -->
        <label for="project-search" class="relative w-full min-w-0 sm:col-span-2 lg:w-64 lg:shrink-0">
          <span class="sr-only">Search projects</span>
          <span aria-hidden="true"
            class="ui-icon ui-icon-search pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#6B7280]"></span>
          <input id="project-search" name="search" type="search" placeholder="Search projects..."
            class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pr-3 pl-9 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#4F46E5] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20" />
        </label>

        <!-- Status Filter -->
        <label for="filter-project-status"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none lg:w-auto lg:flex-none">
          <span class="shrink-0">Status:</span>
          <select id="filter-project-status" name="status"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="all" selected>All (6)</option>
            <option value="active">Active (4)</option>
            <option value="completed">Completed (1)</option>
            <option value="on-hold">On Hold (1)</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>

        <!-- Sort Control -->
        <label for="sort-projects"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none lg:ml-auto lg:w-auto lg:flex-none">
          <span class="shrink-0">Sort:</span>
          <select id="sort-projects" name="sort"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="updated" selected>Recently Updated</option>
            <option value="deadline">Deadline</option>
            <option value="progress">Progress</option>
            <option value="name">Name</option>
            <option value="tasks">Task Count</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>
      </form>

      <!-- Projects Summary Strip -->
      <p class="mt-4 text-sm text-[#4B5563]">
        Showing <strong class="font-semibold text-[#111827]">6</strong> projects:
        4 active, 1 completed, 1 on hold.
      </p>

      <!-- Projects Card Grid -->
      <section aria-labelledby="projects-grid-heading" class="mt-4">
        <h2 id="projects-grid-heading" class="sr-only">Workspace projects</h2>

        <ul class="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          <!-- Card 1: Website Redesign -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true"></span>
                    <span class="break-words">Website Redesign</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    Active
                  </span>
                </div>
                <button id="project-actions-btn-1" type="button" data-project-id="1"
                  aria-label="Actions for Website Redesign" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Refresh marketing site UI, typography, and mobile conversion flows.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">18 of 24 tasks</span>
                <strong class="font-semibold text-[#111827]">75%</strong>
              </p>

              <div role="progressbar" aria-label="Website Redesign completion progress" aria-valuenow="75"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-3/4 rounded-full bg-[#6366F1]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">3 project members: Alex Morgan, Maya Kim, Liam Ross</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-semibold text-[#4F46E5] ring-2 ring-white">AM</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE7F3] text-[10px] font-semibold text-[#BE185D] ring-2 ring-white">MK</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534] ring-2 ring-white">LR</span>
                  </span>
                </span>
                <time datetime="2027-01-15" class="text-xs font-medium text-[#6B7280]">Due Jan 15, 2027</time>
              </footer>
            </article>
          </li>

          <!-- Card 2: Mobile App v2.0 -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true"></span>
                    <span class="break-words">Mobile App v2.0</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    Active
                  </span>
                </div>
                <button id="project-actions-btn-2" type="button" data-project-id="2"
                  aria-label="Actions for Mobile App v2.0" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Rebuild iOS and Android navigation with offline sync support.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">14 of 28 tasks</span>
                <strong class="font-semibold text-[#111827]">50%</strong>
              </p>

              <div role="progressbar" aria-label="Mobile App v2.0 completion progress" aria-valuenow="50"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-1/2 rounded-full bg-[#16A34A]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">3 project members: Liam Ross, Noah Taylor, Sara Patel</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534] ring-2 ring-white">LR</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] text-[10px] font-semibold text-[#1D4ED8] ring-2 ring-white">NT</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E8FF] text-[10px] font-semibold text-[#7E22CE] ring-2 ring-white">SP</span>
                  </span>
                </span>
                <time datetime="2027-02-10" class="text-xs font-medium text-[#6B7280]">Due Feb 10, 2027</time>
              </footer>
            </article>
          </li>

          <!-- Card 3: Q1 Marketing Launch -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden="true"></span>
                    <span class="break-words">Q1 Marketing Launch</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    Active
                  </span>
                </div>
                <button id="project-actions-btn-3" type="button" data-project-id="3"
                  aria-label="Actions for Q1 Marketing Launch" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Coordinate landing pages, email drips, and paid social assets.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">9 of 10 tasks</span>
                <strong class="font-semibold text-[#111827]">90%</strong>
              </p>

              <div role="progressbar" aria-label="Q1 Marketing Launch completion progress" aria-valuenow="90"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-[90%] rounded-full bg-[#F59E0B]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">2 project members: Maya Kim, Noah Taylor</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE7F3] text-[10px] font-semibold text-[#BE185D] ring-2 ring-white">MK</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] text-[10px] font-semibold text-[#1D4ED8] ring-2 ring-white">NT</span>
                  </span>
                </span>
                <time datetime="2027-01-08" class="text-xs font-medium text-[#6B7280]">Due Jan 8, 2027</time>
              </footer>
            </article>
          </li>

          <!-- Card 4: Design System -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true"></span>
                    <span class="break-words">Design System</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    Active
                  </span>
                </div>
                <button id="project-actions-btn-4" type="button" data-project-id="4"
                  aria-label="Actions for Design System" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Standardize spacing, color tokens, and accessible UI components.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">22 of 32 tasks</span>
                <strong class="font-semibold text-[#111827]">69%</strong>
              </p>

              <div role="progressbar" aria-label="Design System completion progress" aria-valuenow="69"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-[69%] rounded-full bg-[#8B5CF6]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">4 project members: Alex Morgan, Sara Patel, Liam Ross, Maya Kim</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-semibold text-[#4F46E5] ring-2 ring-white">AM</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E8FF] text-[10px] font-semibold text-[#7E22CE] ring-2 ring-white">SP</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534] ring-2 ring-white">LR</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE7F3] text-[10px] font-semibold text-[#BE185D] ring-2 ring-white">MK</span>
                  </span>
                </span>
                <time datetime="2027-01-28" class="text-xs font-medium text-[#6B7280]">Due Jan 28, 2027</time>
              </footer>
            </article>
          </li>

          <!-- Card 5: Customer Portal -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#EF4444]" aria-hidden="true"></span>
                    <span class="break-words">Customer Portal</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    On Hold
                  </span>
                </div>
                <button id="project-actions-btn-5" type="button" data-project-id="5"
                  aria-label="Actions for Customer Portal" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Self-service billing dashboard, invoice history, and support tickets.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">6 of 19 tasks</span>
                <strong class="font-semibold text-[#111827]">32%</strong>
              </p>

              <div role="progressbar" aria-label="Customer Portal completion progress" aria-valuenow="32"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-[32%] rounded-full bg-[#EF4444]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">2 project members: Sara Patel, Alex Morgan</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E8FF] text-[10px] font-semibold text-[#7E22CE] ring-2 ring-white">SP</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-semibold text-[#4F46E5] ring-2 ring-white">AM</span>
                  </span>
                </span>
                <time datetime="2027-03-01" class="text-xs font-medium text-[#6B7280]">Due Mar 1, 2027</time>
              </footer>
            </article>
          </li>

          <!-- Card 6: API Documentation -->
          <li>
            <article
              class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#D1D5DB] motion-reduce:transition-none">
              <header class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="flex items-center gap-2 text-base font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true"></span>
                    <span class="break-words">API Documentation</span>
                  </h3>
                  <span class="mt-1.5 inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium text-[#166534]">
                    Completed
                  </span>
                </div>
                <button id="project-actions-btn-6" type="button" data-project-id="6"
                  aria-label="Actions for API Documentation" aria-haspopup="menu" aria-expanded="false"
                  aria-controls="project-actions-menu"
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                  &#8943;
                </button>
              </header>

              <p class="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                Interactive endpoint guides, SDK examples, and migration notes.
              </p>

              <p class="mt-5 flex items-center justify-between gap-2 text-sm">
                <span class="text-[#4B5563]">15 of 15 tasks</span>
                <strong class="font-semibold text-[#111827]">100%</strong>
              </p>

              <div role="progressbar" aria-label="API Documentation completion progress" aria-valuenow="100"
                aria-valuemin="0" aria-valuemax="100" class="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <span class="block h-full w-full rounded-full bg-[#16A34A]"></span>
              </div>

              <footer class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-3.5">
                <span class="flex items-center">
                  <span class="sr-only">2 project members: Noah Taylor, Liam Ross</span>
                  <span aria-hidden="true" class="flex -space-x-2">
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] text-[10px] font-semibold text-[#1D4ED8] ring-2 ring-white">NT</span>
                    <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534] ring-2 ring-white">LR</span>
                  </span>
                </span>
                <time datetime="2026-12-20" class="text-xs font-medium text-[#6B7280]">Done Dec 20, 2026</time>
              </footer>
            </article>
          </li>
        </ul>
      </section>

      <!--
        Shared Project Actions Menu (hidden by default; static markup only).
        Future JS: position via getBoundingClientRect() clamped inside the viewport,
        update aria-labelledby to the active trigger ID, close on outside click or
        Escape, support ArrowUp/ArrowDown/Home/End navigation, return focus to the
        active trigger, and sync aria-expanded.
      -->
      <ul id="project-actions-menu" role="menu" aria-labelledby="project-actions-btn-1" hidden
        class="fixed top-0 left-0 z-50 w-40 max-w-[calc(100vw-1rem)] rounded-lg border border-[#E5E7EB] bg-white py-1.5 text-left shadow-[0_10px_25px_-5px_rgba(17,24,39,0.12)]">
        <li role="none">
          <button type="button" role="menuitem" data-action="open-board"
            class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] focus-visible:bg-[#F3F4F6] focus-visible:outline-none">
            Open Board
          </button>
        </li>
        <li role="none">
          <button type="button" role="menuitem" data-action="edit"
            class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] focus-visible:bg-[#F3F4F6] focus-visible:outline-none">
            Edit Project
          </button>
        </li>
        <li role="none">
          <button type="button" role="menuitem" data-action="archive"
            class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] focus-visible:bg-[#FEF2F2] focus-visible:outline-none">
            Archive
          </button>
        </li>
      </ul>
  
  `
}
