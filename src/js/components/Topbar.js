

export function topbar() {
  const currentPath = location.hash.replace('#/', '')
  const header = document.querySelector('header').innerHTML = `
     <!-- Left: Mobile Toggle & Breadcrumb -->
      <div class="flex min-w-0 items-center gap-3">
        <button
          id="sidebar-toggle"
          type="button"
          aria-controls="workspace-sidebar"
          aria-expanded="false"
          aria-label="Open sidebar menu"
          class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#111827] transition-colors hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none lg:hidden"
        >
          <span class="hamburger" aria-hidden="true"></span>
        </button>

        <nav aria-label="Breadcrumb" class="min-w-0">
          <ol class="flex items-center gap-2 text-sm">
            <li class="hidden truncate text-[#6B7280] sm:block">My Workspace</li>
            <li aria-hidden="true" class="hidden text-[#9CA3AF] sm:block">/</li>
            <li aria-current="page" class="truncate font-semibold text-[#111827]">${currentPath.charAt(0).toUpperCase() + currentPath.slice(1)}</li>
          </ol>
        </nav>
      </div>

      <!-- Right: Global Search, Notifications, Avatar, Primary Action -->
      <div class="flex shrink-0 items-center gap-2 sm:gap-3.5">
        <form role="search" class="relative hidden md:block" onsubmit="return false;">
          <label for="global-search" class="sr-only">Search tasks and projects</label>
          <span
            aria-hidden="true"
            class="ui-icon ui-icon-search pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#6B7280]"
          ></span>
          <input
            id="global-search"
            type="search"
            placeholder="Search tasks, projects..."
            class="h-10 w-60 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] pr-12 pl-9 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#4F46E5] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#4F46E5]/20 lg:w-72"
          />
          <kbd
            aria-hidden="true"
            class="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#6B7280]"
          >
            ⌘K
          </kbd>
        </form>

        <button
          type="button"
          aria-label="Notifications (1 unread)"
          class="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#374151] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] motion-reduce:transition-none"
        >
          <span class="ui-icon ui-icon-bell" aria-hidden="true"></span>
          <span
            aria-hidden="true"
            class="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-white"
          ></span>
        </button>

        <a
          href="#/settings"
          aria-label="Open profile settings for Alex Morgan"
          class="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111827] text-xs font-semibold text-white ring-1 ring-[#E5E7EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] sm:inline-flex"
        >
          AM
        </a>

        <button
          type="button"
          class="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(79,70,229,0.25)] transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] motion-reduce:transition-none sm:px-4"
        >
          <span aria-hidden="true" class="text-base leading-none">+</span>
          <span class="hidden sm:inline">Create New</span>
          <span class="sr-only sm:hidden">Create new task or project</span>
        </button>
      </div>
  `
}


export function topbarHamburgerMenu() {
  //  Minimal Accessible Mobile Sidebar Drawer Toggle
  const sidebar = document.getElementById('workspace-sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle');
  const closeBtn = document.getElementById('sidebar-close');
  const backdrop = document.getElementById('sidebar-backdrop');
  const desktopQuery = window.matchMedia('(min-width: 1024px)');

  function setSidebarOpen(isOpen) {
    sidebar.classList.toggle('-translate-x-full', !isOpen);
    backdrop.classList.toggle('hidden', !isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close sidebar menu' : 'Open sidebar menu');
    if (isOpen) closeBtn.focus();
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setSidebarOpen(!isOpen);
  });

  closeBtn.addEventListener('click', () => {
    setSidebarOpen(false);
    toggleBtn.focus();
  });

  backdrop.addEventListener('click', () => {
    setSidebarOpen(false);
    toggleBtn.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setSidebarOpen(false);
      toggleBtn.focus();
    }
  });

  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setSidebarOpen(false);
  });
}

