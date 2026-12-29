
export function settingsUI() {
  const mainContent = document.getElementById('main-content').innerHTML = `
        <!-- Page Header -->
      <header>
        <h1 class="text-2xl font-bold tracking-tight text-[#111827] sm:text-[26px]">
          Settings
        </h1>
        <p class="mt-1 text-sm text-[#4B5563]">
          Manage your profile, workspace preferences, appearance, and data.
        </p>
      </header>

      <!-- Settings 2x2 Card Grid -->
      <div class="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <!-- Profile Settings Card -->
        <section aria-labelledby="profile-settings-heading"
          class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:p-6">
          <h2 id="profile-settings-heading" class="text-base font-semibold text-[#111827]">
            Profile Settings
          </h2>

          <form class="mt-5 flex flex-1 flex-col gap-4">
            <!-- Profile Avatar Actions -->
            <div class="flex flex-wrap items-center gap-3.5 pb-1">
              <span aria-hidden="true"
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-base font-semibold text-white ring-2 ring-[#EEF2FF]">
                AM
              </span>
              <button type="button"
                class="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#9CA3AF] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Change Photo
              </button>
              <button type="button"
                class="inline-flex min-h-[38px] items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Remove
              </button>
            </div>

            <!-- Full Name -->
            <div class="flex flex-col gap-1.5 sm:grid sm:grid-cols-[140px_1fr] sm:items-center sm:gap-4">
              <label for="profile-name" class="text-sm font-medium text-[#374151]">Full Name</label>
              <input id="profile-name" name="fullName" type="text" value="Alex Morgan" autocomplete="name"
                class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#4F46E5] focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20" />
            </div>

            <!-- Email Address -->
            <div class="flex flex-col gap-1.5 sm:grid sm:grid-cols-[140px_1fr] sm:items-center sm:gap-4">
              <label for="profile-email" class="text-sm font-medium text-[#374151]">Email Address</label>
              <input id="profile-email" name="email" type="email" value="alex@taskflow.app" autocomplete="email"
                class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#4F46E5] focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20" />
            </div>

            <div class="mt-auto flex justify-end pt-3">
              <button type="submit"
                class="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none">
                Save Changes
              </button>
            </div>
          </form>
        </section>

        <!-- Workspace Settings Card -->
        <section aria-labelledby="workspace-settings-heading"
          class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:p-6">
          <h2 id="workspace-settings-heading" class="text-base font-semibold text-[#111827]">
            Workspace Settings
          </h2>

          <form class="mt-5 flex flex-1 flex-col gap-4">
            <!-- Workspace Name -->
            <div class="flex flex-col gap-1.5 sm:grid sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4">
              <label for="workspace-name" class="text-sm font-medium text-[#374151]">Workspace Name</label>
              <input id="workspace-name" name="workspaceName" type="text" value="My Workspace"
                class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#4F46E5] focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20" />
            </div>

            <!-- Default Project View -->
            <div class="flex flex-col gap-1.5 sm:grid sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4">
              <label for="default-project-view" class="text-sm font-medium text-[#374151]">Default Project View</label>
              <div
                class="group relative inline-flex h-10 w-full max-w-[220px] cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none">
                <select id="default-project-view" name="defaultView"
                  class="filter-select h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-3 text-sm font-medium text-[#111827] focus:outline-none">
                  <option value="kanban" selected>Kanban Board</option>
                  <option value="list">List View</option>
                  <option value="dashboard">Dashboard</option>
                </select>
                <span aria-hidden="true"
                  class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
              </div>
            </div>

            <!-- Default Task Sorting -->
            <div class="flex flex-col gap-1.5 sm:grid sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4">
              <label for="default-task-sorting" class="text-sm font-medium text-[#374151]">Default Task Sorting</label>
              <div
                class="group relative inline-flex h-10 w-full max-w-[220px] cursor-pointer items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[background-color,border-color,box-shadow] duration-150 hover:border-[#D1D5DB] hover:bg-white focus-within:border-[#4F46E5] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,70,229,0.12)] motion-reduce:transition-none">
                <select id="default-task-sorting" name="defaultTaskSorting"
                  class="filter-select h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pr-8 pl-3 text-sm font-medium text-[#111827] focus:outline-none">
                  <option value="updated" selected>Recently Updated</option>
                  <option value="due-date">Due Date</option>
                  <option value="priority">Priority</option>
                  <option value="alphabetical">Alphabetical</option>
                </select>
                <span aria-hidden="true"
                  class="filter-chevron text-[#6B7280] transition-colors duration-150 group-hover:text-[#111827] group-focus-within:text-[#4F46E5] motion-reduce:transition-none"></span>
              </div>
            </div>

            <div class="mt-auto flex justify-end pt-3">
              <button type="submit"
                class="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none">
                Update Workspace
              </button>
            </div>
          </form>
        </section>

        <!-- Appearance / Theme Card -->
        <section aria-labelledby="appearance-settings-heading"
          class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:p-6">
          <h2 id="appearance-settings-heading" class="text-base font-semibold text-[#111827]">
            Appearance / Theme
          </h2>

          <form class="mt-5 flex flex-1 flex-col gap-5">
            <!-- Theme Selector -->
            <fieldset>
              <legend class="sr-only">Choose interface theme</legend>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <!-- Light Theme Option -->
                <label
                  class="relative cursor-pointer rounded-xl border border-[#E5E7EB] p-2.5 text-center transition-colors hover:border-[#D1D5DB] has-[input:checked]:border-[#4F46E5] has-[input:checked]:ring-1 has-[input:checked]:ring-[#4F46E5] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[#4F46E5] motion-reduce:transition-none">
                  <input type="radio" name="theme" value="light" checked class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-14 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-2">
                    <span class="flex gap-1">
                      <span class="h-1.5 w-1.5 rounded-full bg-[#EF4444]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#16A34A]"></span>
                    </span>
                    <span class="mt-2 block h-1.5 w-3/4 rounded bg-[#E5E7EB]"></span>
                    <span class="mt-1.5 block h-1.5 w-1/2 rounded bg-[#E5E7EB]"></span>
                  </span>
                  <span aria-hidden="true"
                    class="absolute top-3.5 right-3.5 hidden h-5 w-5 items-center justify-center rounded-full bg-[#4F46E5] text-[11px] font-bold text-white peer-checked:inline-flex">
                    &#10003;
                  </span>
                  <span class="mt-2 block text-sm font-medium text-[#111827]">Light</span>
                </label>

                <!-- Dark Theme Option -->
                <label
                  class="relative cursor-pointer rounded-xl border border-[#E5E7EB] p-2.5 text-center transition-colors hover:border-[#D1D5DB] has-[input:checked]:border-[#4F46E5] has-[input:checked]:ring-1 has-[input:checked]:ring-[#4F46E5] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[#4F46E5] motion-reduce:transition-none">
                  <input type="radio" name="theme" value="dark" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-14 overflow-hidden rounded-lg border border-[#1E293B] bg-[#0F172A] p-2">
                    <span class="flex gap-1">
                      <span class="h-1.5 w-1.5 rounded-full bg-[#EF4444]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#16A34A]"></span>
                    </span>
                    <span class="mt-2 block h-1.5 w-3/4 rounded bg-white/20"></span>
                    <span class="mt-1.5 block h-1.5 w-1/2 rounded bg-white/15"></span>
                  </span>
                  <span aria-hidden="true"
                    class="absolute top-3.5 right-3.5 hidden h-5 w-5 items-center justify-center rounded-full bg-[#4F46E5] text-[11px] font-bold text-white peer-checked:inline-flex">
                    &#10003;
                  </span>
                  <span class="mt-2 block text-sm font-medium text-[#111827]">Dark</span>
                </label>

                <!-- System Theme Option -->
                <label
                  class="relative cursor-pointer rounded-xl border border-[#E5E7EB] p-2.5 text-center transition-colors hover:border-[#D1D5DB] has-[input:checked]:border-[#4F46E5] has-[input:checked]:ring-1 has-[input:checked]:ring-[#4F46E5] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[#4F46E5] motion-reduce:transition-none">
                  <input type="radio" name="theme" value="system" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-14 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[linear-gradient(to_right,#F8FAFC_50%,#0F172A_50%)] p-2">
                    <span class="flex gap-1">
                      <span class="h-1.5 w-1.5 rounded-full bg-[#EF4444]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"></span>
                      <span class="h-1.5 w-1.5 rounded-full bg-[#16A34A]"></span>
                    </span>
                    <span class="mt-2 block h-1.5 w-3/4 rounded bg-[#64748B]/45"></span>
                    <span class="mt-1.5 block h-1.5 w-1/2 rounded bg-[#64748B]/35"></span>
                  </span>
                  <span aria-hidden="true"
                    class="absolute top-3.5 right-3.5 hidden h-5 w-5 items-center justify-center rounded-full bg-[#4F46E5] text-[11px] font-bold text-white peer-checked:inline-flex">
                    &#10003;
                  </span>
                  <span class="mt-2 block text-sm font-medium text-[#111827]">System</span>
                </label>
              </div>
            </fieldset>

            <!-- Accent Color Picker -->
            <fieldset class="flex flex-wrap items-center gap-4">
              <legend class="sr-only">Accent color</legend>
              <span aria-hidden="true" class="text-sm font-medium text-[#374151]">Accent Color</span>
              <span class="flex flex-wrap items-center gap-2.5">
                <label class="cursor-pointer rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#4F46E5]">
                  <input type="radio" name="accentColor" value="indigo" checked aria-label="Indigo accent color" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-6 w-6 rounded-full bg-[#4F46E5] ring-offset-2 peer-checked:ring-2 peer-checked:ring-[#4F46E5]"></span>
                </label>
                <label class="cursor-pointer rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#2563EB]">
                  <input type="radio" name="accentColor" value="blue" aria-label="Blue accent color" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-6 w-6 rounded-full bg-[#2563EB] ring-offset-2 peer-checked:ring-2 peer-checked:ring-[#2563EB]"></span>
                </label>
                <label class="cursor-pointer rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#16A34A]">
                  <input type="radio" name="accentColor" value="green" aria-label="Green accent color" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-6 w-6 rounded-full bg-[#16A34A] ring-offset-2 peer-checked:ring-2 peer-checked:ring-[#16A34A]"></span>
                </label>
                <label class="cursor-pointer rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#8B5CF6]">
                  <input type="radio" name="accentColor" value="purple" aria-label="Purple accent color" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-6 w-6 rounded-full bg-[#8B5CF6] ring-offset-2 peer-checked:ring-2 peer-checked:ring-[#8B5CF6]"></span>
                </label>
                <label class="cursor-pointer rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#F59E0B]">
                  <input type="radio" name="accentColor" value="amber" aria-label="Amber accent color" class="peer sr-only" />
                  <span aria-hidden="true"
                    class="block h-6 w-6 rounded-full bg-[#F59E0B] ring-offset-2 peer-checked:ring-2 peer-checked:ring-[#F59E0B]"></span>
                </label>
              </span>
            </fieldset>

            <!-- Compact Sidebar Toggle -->
            <label for="compact-sidebar" class="inline-flex cursor-pointer items-center gap-3 self-start">
              <input id="compact-sidebar" name="compactSidebar" type="checkbox" role="switch" class="peer sr-only" />
              <span aria-hidden="true"
                class="relative h-6 w-10 shrink-0 rounded-full bg-[#D1D5DB] transition-colors peer-checked:bg-[#4F46E5] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4F46E5] motion-reduce:transition-none after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-xs after:transition-transform peer-checked:after:translate-x-4 motion-reduce:after:transition-none"></span>
              <span class="text-sm font-medium text-[#374151]">Compact sidebar mode</span>
            </label>
          </form>
        </section>

        <!-- Data Management Card -->
        <section aria-labelledby="data-management-heading"
          class="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:p-6">
          <h2 id="data-management-heading" class="text-base font-semibold text-[#111827]">
            Data Management
          </h2>

          <div class="mt-5 flex flex-col divide-y divide-[#F3F4F6]">
            <!-- Export Workspace Data -->
            <div class="flex flex-wrap items-center justify-between gap-4 pb-4">
              <div class="min-w-0">
                <h3 class="text-sm font-semibold text-[#111827]">Export Workspace Data</h3>
                <p class="mt-0.5 text-sm text-[#4B5563]">
                  Download all projects and tasks as a JSON file.
                </p>
              </div>
              <button type="button"
                class="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#9CA3AF] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none">
                Export Data
              </button>
            </div>

            <!-- Reset Demo Data -->
            <div class="flex flex-wrap items-center justify-between gap-4 pt-4">
              <div class="min-w-0">
                <h3 class="text-sm font-semibold text-[#111827]">Reset Demo Data</h3>
                <p class="mt-0.5 text-sm text-[#4B5563]">
                  Restore the default sample projects and tasks in this workspace.
                </p>
              </div>
              <button type="button"
                class="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-[#FECACA] bg-white px-4 py-2 text-sm font-medium text-[#DC2626] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-colors hover:border-[#FCA5A5] hover:bg-[#FEF2F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] motion-reduce:transition-none">
                Reset Demo Data
              </button>
            </div>
          </div>
        </section>
      </div>
  `
}