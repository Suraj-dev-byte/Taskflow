

export function activityUI() {
  const mainContent = document.getElementById('main-content').innerHTML = `
       <!-- Page Header & Filter Controls (UI placeholders; wire logic later in JS) -->
      <header class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-[#111827] sm:text-[26px]">
            Activity
          </h1>
          <p class="mt-1 text-sm text-[#4B5563]">
            A chronological log of updates across all workspace projects.
          </p>
        </div>

        <form role="search" aria-label="Filter activity log"
          class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:flex md:flex-wrap md:items-center">
          <!-- Project Filter -->
          <label for="activity-project"
            class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] focus-within:border-[#4F46E5] focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none md:w-auto">
            <span class="sr-only">Filter activity by project</span>
            <select id="activity-project" name="project"
              class="filter-select h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-3.5 text-sm font-medium text-[#111827] focus:outline-none">
              <option value="all" selected>All Projects</option>
              <option value="website-redesign">Website Redesign</option>
              <option value="design-system">Design System</option>
              <option value="customer-portal">Customer Portal</option>
              <option value="q1-marketing">Q1 Marketing Launch</option>
              <option value="api-docs">API Documentation</option>
              <option value="mobile-app">Mobile App v2.0</option>
            </select>
            <span aria-hidden="true"
              class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
          </label>

          <!-- Member Filter -->
          <label for="activity-member"
            class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] focus-within:border-[#4F46E5] focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none md:w-auto">
            <span class="sr-only">Filter activity by member</span>
            <select id="activity-member" name="member"
              class="filter-select h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-3.5 text-sm font-medium text-[#111827] focus:outline-none">
              <option value="all" selected>All Members</option>
              <option value="alex-morgan">Alex Morgan</option>
              <option value="maya-kim">Maya Kim</option>
              <option value="liam-ross">Liam Ross</option>
              <option value="sara-patel">Sara Patel</option>
              <option value="noah-taylor">Noah Taylor</option>
            </select>
            <span aria-hidden="true"
              class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
          </label>

          <!-- Event Type Filter -->
          <label for="activity-event"
            class="group relative inline-flex h-10 w-full min-w-0 cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] focus-within:border-[#4F46E5] focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none md:w-auto">
            <span class="sr-only">Filter activity by event type</span>
            <select id="activity-event" name="event"
              class="filter-select h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-3.5 text-sm font-medium text-[#111827] focus:outline-none">
              <option value="all" selected>All Events</option>
              <option value="completed">Task Completed</option>
              <option value="status">Status Changed</option>
              <option value="priority">Priority Updated</option>
              <option value="task-added">Task Added</option>
              <option value="project-created">Project Created</option>
              <option value="comment">Commented</option>
            </select>
            <span aria-hidden="true"
              class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
          </label>

          <!-- Export Log Button -->
          <button type="button" aria-label="Export activity log"
            class="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-colors hover:border-[#D1D5DB] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none md:w-auto">
            <span class="ui-icon ui-icon-download text-[#4B5563]" aria-hidden="true"></span>
            <span>Export Log</span>
          </button>
        </form>
      </header>

      <!-- Activity Timeline Container -->
      <div class="mt-6 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
        <!-- Today Group -->
        <section aria-labelledby="activity-today-heading" class="p-4 sm:p-6">
          <h2 id="activity-today-heading" class="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
            Today — December 24, 2026
          </h2>

          <ol class="timeline-list mt-5 space-y-5">
            <!-- Event 1: Completed Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D] ring-4 ring-white">
                <span class="ui-icon ui-icon-check-circle"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-semibold text-[#4F46E5]">
                    AM
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Alex Morgan</strong>
                    completed task
                    <strong class="font-semibold text-[#111827]">Define color palette tokens</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-medium text-[#4338CA]">
                    Website Redesign
                  </span>
                  <time datetime="2026-12-24T11:48" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    12 minutes ago
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 2: Status Changed -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-sm font-semibold text-[#1D4ED8] ring-4 ring-white">
                &rarr;
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[11px] font-semibold text-[#BE185D]">
                    MK
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Maya Kim</strong>
                    changed status of
                    <strong class="font-semibold text-[#111827]">Build hero section layout</strong>
                    from <strong class="font-semibold text-[#111827]">To Do</strong>
                    to <strong class="font-semibold text-[#111827]">In Progress</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-medium text-[#4338CA]">
                    Website Redesign
                  </span>
                  <time datetime="2026-12-24T11:12" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    48 minutes ago
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 3: Priority Updated -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309] ring-4 ring-white">
                <span class="ui-icon ui-icon-flag"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[11px] font-semibold text-[#166534]">
                    LR
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Liam Ross</strong>
                    updated priority of
                    <strong class="font-semibold text-[#111827]">Fix notification dropdown z-index</strong>
                    to <strong class="font-semibold text-[#111827]">High</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-medium text-[#4338CA]">
                    Website Redesign
                  </span>
                  <time datetime="2026-12-24T10:00" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    2 hours ago
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 4: Added Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-base font-medium leading-none text-[#4F46E5] ring-4 ring-white">
                +
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[11px] font-semibold text-[#7E22CE]">
                    SP
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Sara Patel</strong>
                    added a new task
                    <strong class="font-semibold text-[#111827]">Audit WCAG color contrast tokens</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-medium text-[#7E22CE]">
                    Design System
                  </span>
                  <time datetime="2026-12-24T09:00" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    3 hours ago
                  </time>
                </div>
              </div>
            </li>
          </ol>
        </section>

        <!-- Yesterday Group -->
        <section aria-labelledby="activity-yesterday-heading" class="p-4 sm:p-6">
          <h2 id="activity-yesterday-heading" class="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
            Yesterday — December 23, 2026
          </h2>

          <ol class="timeline-list mt-5 space-y-5">
            <!-- Event 5: Created Project -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5] ring-4 ring-white">
                <span class="ui-icon ui-icon-folder"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-semibold text-[#4F46E5]">
                    AM
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Alex Morgan</strong>
                    created a new project
                    <strong class="font-semibold text-[#111827]">Customer Portal</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                    Customer Portal
                  </span>
                  <time datetime="2026-12-23T16:15" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Yesterday at 4:15 PM
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 6: Commented -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#4B5563] ring-4 ring-white">
                <span class="ui-icon ui-icon-comment"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[11px] font-semibold text-[#1D4ED8]">
                    NT
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Noah Taylor</strong>
                    commented on
                    <strong class="font-semibold text-[#111827]">Write Q1 launch email sequence</strong>
                    &mdash; <em class="text-[#4B5563]">“Draft copy is ready for final review.”</em>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                    Q1 Marketing Launch
                  </span>
                  <time datetime="2026-12-23T14:40" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Yesterday at 2:40 PM
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 7: Completed Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D] ring-4 ring-white">
                <span class="ui-icon ui-icon-check-circle"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[11px] font-semibold text-[#BE185D]">
                    MK
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Maya Kim</strong>
                    completed task
                    <strong class="font-semibold text-[#111827]">Update API rate-limit documentation</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    API Documentation
                  </span>
                  <time datetime="2026-12-23T11:05" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Yesterday at 11:05 AM
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 8: Moved Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-sm font-semibold text-[#1D4ED8] ring-4 ring-white">
                &rarr;
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[11px] font-semibold text-[#166534]">
                    LR
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Liam Ross</strong>
                    moved
                    <strong class="font-semibold text-[#111827]">Finalize mobile onboarding screens</strong>
                    to <strong class="font-semibold text-[#111827]">In Review</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium text-[#166534]">
                    Mobile App v2.0
                  </span>
                  <time datetime="2026-12-23T09:20" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Yesterday at 9:20 AM
                  </time>
                </div>
              </div>
            </li>
          </ol>
        </section>

        <!-- Earlier Group -->
        <section aria-labelledby="activity-earlier-heading" class="p-4 sm:p-6">
          <h2 id="activity-earlier-heading" class="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
            Earlier — December 2026
          </h2>

          <ol class="timeline-list mt-5 space-y-5">
            <!-- Event 9: Completed Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D] ring-4 ring-white">
                <span class="ui-icon ui-icon-check-circle"></span>
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[11px] font-semibold text-[#1D4ED8]">
                    NT
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Noah Taylor</strong>
                    completed task
                    <strong class="font-semibold text-[#111827]">Publish API migration guide</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                    API Documentation
                  </span>
                  <time datetime="2026-12-20T15:30" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Dec 20 at 3:30 PM
                  </time>
                </div>
              </div>
            </li>

            <!-- Event 10: Added Task -->
            <li class="relative flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true"
                class="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-base font-medium leading-none text-[#4F46E5] ring-4 ring-white">
                +
              </span>
              <div class="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div class="flex min-w-0 items-start gap-3 md:items-center">
                  <span aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[11px] font-semibold text-[#7E22CE]">
                    SP
                  </span>
                  <p class="min-w-0 text-sm leading-relaxed text-[#374151]">
                    <strong class="font-semibold text-[#111827]">Sara Patel</strong>
                    added a new task
                    <strong class="font-semibold text-[#111827]">Wireframe billing history table</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 pl-11 md:shrink-0 md:justify-end md:gap-5 md:pl-0">
                  <span class="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                    Customer Portal
                  </span>
                  <time datetime="2026-12-19T10:15" class="whitespace-nowrap text-xs text-[#6B7280] md:w-32 md:text-right">
                    Dec 19 at 10:15 AM
                  </time>
                </div>
              </div>
            </li>
          </ol>
        </section>
      </div>
  `
}