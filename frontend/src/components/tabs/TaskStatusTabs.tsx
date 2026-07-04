interface Tab {
  label: string;
  count: number;
}

interface TaskStatusTabsProps {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: (label: string) => void;
}

export default function TaskStatusTabs({ tabs, activeTab, setActiveTab }: TaskStatusTabsProps) {
  return (
    <div className="my-2 overflow-x-auto">
      <div className="flex rounded-lg border border-black/10 bg-white p-1 shadow-sm shadow-black/5 dark:bg-white/[0.04] dark:border-white/10">
        {
          tabs.map((tab) => (
            <button key={tab.label}
              className={`relative rounded-md px-3 md:px-4 py-2 text-sm font-extrabold cursor-pointer whitespace-nowrap transition ${activeTab === tab.label ? 'text-white bg-ink shadow-sm shadow-black/10 dark:bg-primary' : 'text-ink/55 hover:text-ink hover:bg-black/[0.03] dark:text-white/55 dark:hover:text-white dark:hover:bg-white/[0.06]'}`}
              onClick={() => setActiveTab(tab.label)}>
              <div className='flex items-center'>
                <span className='text-xs'>{tab.label}</span>
                <span className={`text-xs ml-2 px-2 py-0.5 rounded-full ${activeTab === tab.label ? 'bg-primary text-white dark:bg-white/20' : 'bg-black/5 text-ink/60 dark:bg-white/10 dark:text-white/60'}`}>{tab.count}</span>
              </div>
            </button>
          ))
        }
</div>
    </div>
  )
}
