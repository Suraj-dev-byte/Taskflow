
;

export function sidebar() {
  const sidebar = document.querySelector('nav').innerHTML = `
 <ul class="space-y-1 navLinksContainer">
          <li>
            <a href="#/dashboard" aria-current="page"
              class="sidebar-active flex min-h-[42px] items-center gap-3 rounded-lg bg-white/10 px-3 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8]">
              <span class="ui-icon ui-icon-dashboard" aria-hidden="true"></span>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#/my-tasks"
              class="flex min-h-[42px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8] motion-reduce:transition-none">
              <span class="ui-icon icon-task" aria-hidden="true"></span>
              <span>My Tasks</span>
            </a>
          </li>
          <li>
            <a href="#/projects"
              class="flex min-h-[42px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8] motion-reduce:transition-none">
              <span class="ui-icon ui-icon-folder" aria-hidden="true"></span>
              <span>Projects</span>
            </a>
          </li>
          <li>
            <a href="#/activity"
              class="flex min-h-[42px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8] motion-reduce:transition-none">
              <span class="ui-icon icon-activity" aria-hidden="true"></span>
              <span>Activity</span>
            </a>
          </li>
          <li>
            <a href="#/settings"
              class="flex min-h-[42px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818CF8] motion-reduce:transition-none">
              <span class="ui-icon ui-icon-settings" aria-hidden="true"></span>
              <span>Settings</span>
            </a>
          </li>
        </ul>
  `
}

