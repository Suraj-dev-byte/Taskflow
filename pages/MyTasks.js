export function myTaskUi() {
  const mainContent = document.getElementById('main-content').innerHTML = `
     <!-- Page Header -->
      <header class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2.5">
            <h1 class="text-2xl font-bold tracking-tight text-[#111827] sm:text-[26px]">
              My Tasks
            </h1>
            <span class="rounded-full bg-[#E5E7EB] px-2.5 py-0.5 text-xs font-medium text-[#374151]">
              18 tasks
            </span>
          </div>
          <p class="mt-1 text-sm text-[#4B5563]">
            Track, filter, and update all tasks assigned to you.
          </p>
        </div>

        <button type="button"
          class="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none">
          <span aria-hidden="true" class="text-base leading-none">+</span>
          <span>Add Task</span>
        </button>
      </header>

      <!-- Search, Filter & Sort Toolbar -->
      <form role="search" aria-label="Filter tasks"
        class="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:grid-cols-2 xl:flex xl:flex-wrap xl:items-center">
        <!-- Title Search Input -->
        <label for="task-search" class="relative w-full min-w-0 sm:col-span-2 xl:w-60 xl:shrink-0">
          <span class="sr-only">Filter tasks by title</span>
          <span aria-hidden="true"
            class="ui-icon ui-icon-search pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#6B7280]"></span>
          <input id="task-search" name="search" type="search" placeholder="Filter tasks by title..."
            class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pr-3 pl-9 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#4F46E5] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20" />
        </label>

        <!-- Project Filter -->
        <label for="filter-project"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none xl:w-auto xl:flex-none">
          <span class="shrink-0">Project:</span>
          <select id="filter-project" name="project"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="all" selected>All Projects</option>
            <option value="website-redesign">Website Redesign</option>
            <option value="mobile-app">Mobile App v2.0</option>
            <option value="design-system">Design System</option>
            <option value="q1-marketing">Q1 Marketing Launch</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>

        <!-- Status Filter -->
        <label for="filter-status"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none xl:w-auto xl:flex-none">
          <span class="shrink-0">Status:</span>
          <select id="filter-status" name="status"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="all" selected>All</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="in-review">In Review</option>
            <option value="done">Done</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>

        <!-- Priority Filter -->
        <label for="filter-priority"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none xl:w-auto xl:flex-none">
          <span class="shrink-0">Priority:</span>
          <select id="filter-priority" name="priority"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="all" selected>All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>

        <!-- Sort Control -->
        <label for="sort-tasks"
          class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pl-3 text-[13px] font-medium text-[#6B7280] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none xl:ml-auto xl:w-auto xl:flex-none">
          <span class="shrink-0">Sort:</span>
          <select id="sort-tasks" name="sort"
            class="filter-select h-full min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-1.5 text-[13.5px] font-semibold text-[#111827] focus:outline-none">
            <option value="due-date" selected>Due Date</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
            <option value="title">Title</option>
          </select>
          <span aria-hidden="true"
            class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
        </label>
      </form>

      <!-- Tasks Table Card -->
      <section aria-labelledby="tasks-table-heading"
        class="mt-4 min-w-0 rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
        <h2 id="tasks-table-heading" class="sr-only">Assigned tasks list</h2>

        <!-- Horizontal scroll wrapper for mobile/tablet/small-laptop viewports -->
        <div class="overflow-x-auto xl:overflow-visible">
          <table class="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr
                class="border-b border-[#E5E7EB] bg-[#F9FAFB] text-[11px] font-semibold tracking-wider text-[#6B7280] uppercase">
                <th scope="col" class="w-12 py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select all tasks"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </th>
                <th scope="col" class="px-3 py-3.5">Task Title</th>
                <th scope="col" class="px-3 py-3.5">Project</th>
                <th scope="col" class="px-3 py-3.5">Status</th>
                <th scope="col" class="px-3 py-3.5">Priority</th>
                <th scope="col" class="px-3 py-3.5">Assignee</th>
                <th scope="col" class="px-3 py-3.5">Due Date</th>
                <th scope="col" class="w-20 py-3.5 pr-5 pl-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-[#F3F4F6]">
              <!-- Row 1 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Redesign hero navigation layout"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Redesign hero navigation layout
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#6366F1] align-middle"
                    aria-hidden="true"></span>
                  Website Redesign
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    In Progress
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                    High
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-semibold text-[#4F46E5]">AM</span>
                    Alex M.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-26">Dec 26, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-1" type="button" data-task-id="1"
                    aria-label="Actions for Redesign hero navigation layout" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 2 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Build Kanban drag-and-drop state"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Build Kanban drag-and-drop state
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#6366F1] align-middle"
                    aria-hidden="true"></span>
                  Website Redesign
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    In Review
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                    High
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[10px] font-semibold text-[#BE185D]">MK</span>
                    Maya K.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-27">Dec 27, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-2" type="button" data-task-id="2"
                    aria-label="Actions for Build Kanban drag-and-drop state" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 3 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Finalize mobile onboarding screens"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Finalize mobile onboarding screens
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#16A34A] align-middle"
                    aria-hidden="true"></span>
                  Mobile App v2.0
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-[#374151]">
                    To Do
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    Medium
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534]">LR</span>
                    Liam R.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-29">Dec 29, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-3" type="button" data-task-id="3"
                    aria-label="Actions for Finalize mobile onboarding screens" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 4 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Audit WCAG color contrast tokens"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Audit WCAG color contrast tokens
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#8B5CF6] align-middle"
                    aria-hidden="true"></span>
                  Design System
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium text-[#166534]">
                    Done
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-[#4B5563]">
                    Low
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[10px] font-semibold text-[#7E22CE]">SP</span>
                    Sara P.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-22">Dec 22, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-4" type="button" data-task-id="4"
                    aria-label="Actions for Audit WCAG color contrast tokens" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 5 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Write Q1 launch email sequence"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Write Q1 launch email sequence
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#F59E0B] align-middle"
                    aria-hidden="true"></span>
                  Q1 Marketing Launch
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    In Progress
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    Medium
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[10px] font-semibold text-[#1D4ED8]">NT</span>
                    Noah T.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-30">Dec 30, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-5" type="button" data-task-id="5"
                    aria-label="Actions for Write Q1 launch email sequence" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 6 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Fix notification dropdown z-index"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Fix notification dropdown z-index
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#6366F1] align-middle"
                    aria-hidden="true"></span>
                  Website Redesign
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-[#374151]">
                    To Do
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                    High
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-semibold text-[#4F46E5]">AM</span>
                    Alex M.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-25">Dec 25, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-6" type="button" data-task-id="6"
                    aria-label="Actions for Fix notification dropdown z-index" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 7 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Optimize dashboard chart queries"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Optimize dashboard chart queries
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#16A34A] align-middle"
                    aria-hidden="true"></span>
                  Mobile App v2.0
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    In Review
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    Medium
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[10px] font-semibold text-[#BE185D]">MK</span>
                    Maya K.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2027-01-02">Jan 2, 2027</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-7" type="button" data-task-id="7"
                    aria-label="Actions for Optimize dashboard chart queries" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>

              <!-- Row 8 -->
              <tr class="hover:bg-[#F9FAFB]">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" aria-label="Select task: Update API rate-limit documentation"
                    class="h-4 w-4 cursor-pointer rounded border-[#D1D5DB] text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]" />
                </td>
                <th scope="row" class="px-3 py-3.5 font-medium text-[#111827]">
                  Update API rate-limit documentation
                </th>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <span class="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#8B5CF6] align-middle"
                    aria-hidden="true"></span>
                  Design System
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium text-[#166534]">
                    Done
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-[#4B5563]">
                    Low
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-2 text-[#111827]">
                    <span aria-hidden="true"
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-semibold text-[#166534]">LR</span>
                    Liam R.
                  </span>
                </td>
                <td class="px-3 py-3.5 whitespace-nowrap text-[#374151]">
                  <time datetime="2026-12-20">Dec 20, 2026</time>
                </td>
                <td class="py-3.5 pr-5 pl-3 text-right">
                  <button id="task-actions-btn-8" type="button" data-task-id="8"
                    aria-label="Actions for Update API rate-limit documentation" aria-haspopup="menu"
                    aria-expanded="false" aria-controls="task-actions-menu"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-lg leading-none text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                    &#8943;
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!--
          Shared Task Actions Menu (hidden by default; outside overflow-x-auto to prevent clipping).
          Uses fixed viewport positioning so future JS can anchor it dynamically to the clicked
          trigger via getBoundingClientRect() (clamped within the viewport on mobile/tablet/desktop)
          instead of any fragile hardcoded vertical offset.

          Future JS requirements (complete ARIA menu interaction pattern):
          - Open and close on trigger click; update aria-labelledby to the active trigger ID.
          - Close on outside click.
          - Close on Escape key.
          - ArrowUp / ArrowDown keyboard navigation across menu items.
          - Home / End keyboard navigation to first / last menu item.
          - Return focus to the active trigger button after closing.
          - Synchronize aria-expanded ("true" / "false") with menu visibility.
        -->
        <ul id="task-actions-menu" role="menu" aria-labelledby="task-actions-btn-1" hidden
          class="fixed top-0 left-0 z-50 w-36 max-w-[calc(100vw-1rem)] rounded-lg border border-[#E5E7EB] bg-white py-1.5 text-left shadow-[0_10px_25px_-5px_rgba(17,24,39,0.12)]">
          <li role="none">
            <button type="button" role="menuitem" data-action="edit"
              class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] focus-visible:bg-[#F3F4F6] focus-visible:outline-none">
              Edit Task
            </button>
          </li>
          <li role="none">
            <button type="button" role="menuitem" data-action="duplicate"
              class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] focus-visible:bg-[#F3F4F6] focus-visible:outline-none">
              Duplicate
            </button>
          </li>
          <li role="none">
            <button type="button" role="menuitem" data-action="delete"
              class="block w-full px-3.5 py-1.5 text-left text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] focus-visible:bg-[#FEF2F2] focus-visible:outline-none">
              Delete
            </button>
          </li>
        </ul>

        <!-- Pagination Footer -->
        <footer class="flex flex-col items-center justify-between gap-3 border-t border-[#E5E7EB] px-4 py-3.5 sm:flex-row sm:px-5">
          <p class="text-sm text-[#4B5563]">Showing 1–8 of 18 tasks</p>

          <nav aria-label="Pagination" data-pagination>
            <ul class="flex items-center gap-1.5 text-sm">
              <li>
                <button type="button" disabled aria-label="Previous page" data-page-action="prev"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#9CA3AF] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60">
                  &lsaquo;
                </button>
              </li>
              <li>
                <a href="#/my-tasks?page=1" aria-label="Page 1" aria-current="page" data-page="1"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#4F46E5] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]">
                  1
                </a>
              </li>
              <li>
                <a href="#/my-tasks?page=2" aria-label="Page 2" data-page="2"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white font-medium text-[#374151] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                  2
                </a>
              </li>
              <li>
                <a href="#/my-tasks?page=3" aria-label="Page 3" data-page="3"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white font-medium text-[#374151] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                  3
                </a>
              </li>
              <li>
                <a href="#/my-tasks?page=2" aria-label="Next page" data-page="2" data-page-action="next"
                  class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                  &rsaquo;
                </a>
              </li>
            </ul>
          </nav>
        </footer>
      </section>
`

}
