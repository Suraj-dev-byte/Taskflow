
export function dashboard() {
  const mainContent = document.getElementById('main-content').innerHTML = `
  <header class="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-[#111827] sm:text-[26px]">
            Good morning, Alex
          </h1>
          <p class="mt-1 text-sm text-[#4B5563]">
            Here's what's happening with your projects.
          </p>
        </div>
        <time datetime="2026-12-24" class="text-sm font-medium text-[#6B7280]">
          Dec 24, 2026
        </time>
      </header>

      <!-- KPI Statistics Cards -->
      <section aria-label="Workspace statistics" class="mt-6">
        <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <li class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <p class="flex items-center gap-3">
              <span aria-hidden="true"
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                <span class="ui-icon ui-icon-folder"></span>
              </span>
              <span class="text-3xl font-bold tracking-tight text-[#111827]">12</span>
            </p>
            <h2 class="mt-3 text-sm font-semibold text-[#111827]">Total Projects</h2>
            <p class="mt-0.5 text-xs text-[#6B7280]">+2 this month</p>
          </li>

          <li class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <p class="flex items-center gap-3">
              <span aria-hidden="true"
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                <span class="ui-icon icon-task"></span>
              </span>
              <span class="text-3xl font-bold tracking-tight text-[#111827]">148</span>
            </p>
            <h2 class="mt-3 text-sm font-semibold text-[#111827]">Total Tasks</h2>
            <p class="mt-0.5 text-xs text-[#6B7280]">24 due this week</p>
          </li>

          <li class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <p class="flex items-center gap-3">
              <span aria-hidden="true"
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                <span class="ui-icon ui-icon-check-circle"></span>
              </span>
              <span class="text-3xl font-bold tracking-tight text-[#111827]">96</span>
            </p>
            <h2 class="mt-3 text-sm font-semibold text-[#111827]">Completed Tasks</h2>
            <p class="mt-0.5 text-xs text-[#6B7280]">65% completion rate</p>
          </li>

          <li class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <p class="flex items-center gap-3">
              <span aria-hidden="true"
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEE2E2] text-[#DC2626]">
                <span class="ui-icon ui-icon-alert-circle"></span>
              </span>
              <span class="text-3xl font-bold tracking-tight text-[#111827]">7</span>
            </p>
            <h2 class="mt-3 text-sm font-semibold text-[#111827]">Overdue Tasks</h2>
            <p class="mt-0.5 text-xs text-[#6B7280]">Needs attention</p>
          </li>
        </ul>
      </section>

      <!-- Main Dashboard Grid -->
      <div class="mt-5 grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        <!-- Left Column: Progress & Recent Projects -->
        <div class="flex flex-col gap-5 xl:col-span-7">
          <!-- Overall Task Progress -->
          <section aria-labelledby="progress-heading"
            class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <header class="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="progress-heading" class="text-base font-semibold text-[#111827]">
                Overall Task Progress
              </h2>
              <p class="text-sm text-[#4B5563]">96 of 148 tasks completed (65%)</p>
            </header>

            <div role="progressbar" aria-label="Overall task completion progress" aria-valuenow="65" aria-valuemin="0"
              aria-valuemax="100" class="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
              <span class="block h-full w-[65%] rounded-full bg-[#6366F1]"></span>
            </div>

            <ul class="mt-4 flex flex-wrap gap-2 text-xs font-medium">
              <li class="rounded-full bg-[#F3F4F6] px-3 py-1 text-[#374151]">To Do: 22</li>
              <li class="rounded-full bg-[#DBEAFE] px-3 py-1 text-[#1D4ED8]">In Progress: 19</li>
              <li class="rounded-full bg-[#FEF3C7] px-3 py-1 text-[#92400E]">In Review: 11</li>
              <li class="rounded-full bg-[#DCFCE7] px-3 py-1 text-[#166534]">Done: 96</li>
            </ul>
          </section>

          <!-- Recent Projects -->
          <section aria-labelledby="projects-heading"
            class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <header class="flex items-center justify-between gap-2">
              <h2 id="projects-heading" class="text-base font-semibold text-[#111827]">
                Recent Projects
              </h2>
              <a href="#/projects"
                class="rounded-sm text-sm font-medium text-[#4F46E5] hover:text-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]">
                View all
              </a>
            </header>

            <ul class="mt-4 space-y-3">
              <li class="rounded-lg border border-[#E5E7EB] p-4">
                <p class="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span class="inline-flex items-center gap-2 font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 rounded-full bg-[#6366F1]" aria-hidden="true"></span>
                    Website Redesign
                  </span>
                  <span class="inline-flex items-center gap-3 text-[#6B7280]">
                    <span>18/24 tasks</span>
                    <strong class="font-semibold text-[#111827]">75%</strong>
                  </span>
                </p>
                <div role="progressbar" aria-label="Website Redesign progress" aria-valuenow="75" aria-valuemin="0"
                  aria-valuemax="100" class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <span class="block h-full w-3/4 rounded-full bg-[#6366F1]"></span>
                </div>
                <p class="mt-2 text-xs text-[#6B7280]">Updated 2h ago</p>
              </li>

              <li class="rounded-lg border border-[#E5E7EB] p-4">
                <p class="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span class="inline-flex items-center gap-2 font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 rounded-full bg-[#16A34A]" aria-hidden="true"></span>
                    Mobile App v2.0
                  </span>
                  <span class="inline-flex items-center gap-3 text-[#6B7280]">
                    <span>14/28 tasks</span>
                    <strong class="font-semibold text-[#111827]">50%</strong>
                  </span>
                </p>
                <div role="progressbar" aria-label="Mobile App v2.0 progress" aria-valuenow="50" aria-valuemin="0"
                  aria-valuemax="100" class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <span class="block h-full w-1/2 rounded-full bg-[#16A34A]"></span>
                </div>
                <p class="mt-2 text-xs text-[#6B7280]">Updated 5h ago</p>
              </li>

              <li class="rounded-lg border border-[#E5E7EB] p-4">
                <p class="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span class="inline-flex items-center gap-2 font-semibold text-[#111827]">
                    <span class="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true"></span>
                    Q1 Marketing Launch
                  </span>
                  <span class="inline-flex items-center gap-3 text-[#6B7280]">
                    <span>9/10 tasks</span>
                    <strong class="font-semibold text-[#111827]">90%</strong>
                  </span>
                </p>
                <div role="progressbar" aria-label="Q1 Marketing Launch progress" aria-valuenow="90" aria-valuemin="0"
                  aria-valuemax="100" class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <span class="block h-full w-[90%] rounded-full bg-[#F59E0B]"></span>
                </div>
                <p class="mt-2 text-xs text-[#6B7280]">Updated yesterday</p>
              </li>
            </ul>
          </section>
        </div>

        <!-- Right Column: Deadlines & Activity -->
        <div class="flex flex-col gap-5 xl:col-span-5">
          <!-- Upcoming Deadlines -->
          <section aria-labelledby="deadlines-heading"
            class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <h2 id="deadlines-heading" class="text-base font-semibold text-[#111827]">
              Upcoming Deadlines
            </h2>

            <ul class="mt-4 divide-y divide-[#F3F4F6]">
              <li class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <span class="min-w-0 leading-snug">
                  <span class="block truncate text-sm font-semibold text-[#111827]">
                    Finalize hero copy
                  </span>
                  <span class="block truncate text-xs text-[#6B7280]">Website Redesign</span>
                </span>
                <time datetime="2026-12-26"
                  class="shrink-0 rounded-full bg-[#FEE2E2] px-2.5 py-1 text-xs font-medium text-[#B91C1C]">
                  Dec 26
                </time>
              </li>

              <li class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <span class="min-w-0 leading-snug">
                  <span class="block truncate text-sm font-semibold text-[#111827]">
                    API auth review
                  </span>
                  <span class="block truncate text-xs text-[#6B7280]">Mobile App v2.0</span>
                </span>
                <time datetime="2026-12-28"
                  class="shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-medium text-[#92400E]">
                  Dec 28
                </time>
              </li>

              <li class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <span class="min-w-0 leading-snug">
                  <span class="block truncate text-sm font-semibold text-[#111827]">
                    Design QA pass
                  </span>
                  <span class="block truncate text-xs text-[#6B7280]">Website Redesign</span>
                </span>
                <time datetime="2026-12-30"
                  class="shrink-0 rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#374151]">
                  Dec 30
                </time>
              </li>

              <li class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <span class="min-w-0 leading-snug">
                  <span class="block truncate text-sm font-semibold text-[#111827]">
                    Campaign assets
                  </span>
                  <span class="block truncate text-xs text-[#6B7280]">Q1 Marketing Launch</span>
                </span>
                <time datetime="2027-01-03"
                  class="shrink-0 rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#374151]">
                  Jan 3
                </time>
              </li>
            </ul>
          </section>

          <!-- Recent Activity -->
          <section aria-labelledby="activity-heading"
            class="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
            <h2 id="activity-heading" class="text-base font-semibold text-[#111827]">
              Recent Activity
            </h2>

            <ul class="mt-4 divide-y divide-[#F3F4F6]">
              <li class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span aria-hidden="true"
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-semibold text-[#4F46E5]">
                  AM
                </span>
                <p class="min-w-0 flex-1 truncate text-sm text-[#111827]">
                  <strong class="font-semibold">Alex</strong> completed 'Update pricing table'
                </p>
                <time class="shrink-0 text-xs text-[#6B7280]">12m ago</time>
              </li>

              <li class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span aria-hidden="true"
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[11px] font-semibold text-[#BE185D]">
                  MK
                </span>
                <p class="min-w-0 flex-1 truncate text-sm text-[#111827]">
                  <strong class="font-semibold">Maya</strong> moved 'Navbar spec' to In Review
                </p>
                <time class="shrink-0 text-xs text-[#6B7280]">1h ago</time>
              </li>

              <li class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span aria-hidden="true"
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[11px] font-semibold text-[#166534]">
                  LR
                </span>
                <p class="min-w-0 flex-1 truncate text-sm text-[#111827]">
                  <strong class="font-semibold">Liam</strong> created project 'Design System'
                </p>
                <time class="shrink-0 text-xs text-[#6B7280]">3h ago</time>
              </li>
            </ul>
          </section>
        </div>
      </div>
  `
  console.log(mainContent);
}