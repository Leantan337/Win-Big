import Link from "next/link";

export default function Notifications() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between whitespace-nowrap border-b border-black/10 dark:border-white/10 bg-background-light/80 dark:bg-background-dark/80 px-4 sm:px-6 md:px-10 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-gray-900 dark:text-white">
            <div className="size-6 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <div className="flex items-center gap-9">
              <Link className="text-sm font-medium leading-normal text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors" href="/">Home</Link>
              <Link className="text-sm font-medium leading-normal text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors" href="/live-draw">Games</Link>
              <Link className="text-sm font-medium leading-normal text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors" href="/leaderboard">Results</Link>
              <Link className="text-sm font-medium leading-normal text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors" href="#">Promotions</Link>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 bg-primary/20 hover:bg-primary/30 text-gray-900 dark:text-white transition-colors gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                <span className="material-symbols-outlined text-xl">shopping_cart</span>
              </button>
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User profile picture" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDP6Tn8SILyMS1q_djbprQQE2a00jmGTxkWyPdhVdwFVUVVT1yfMIluvAssYyzTfXoZQfO0qU7Gvfy8NxqDbUpq7ombi9YH_B7l79Q219jqhxz8tNBGROLJW4O4x0LgW8L5qAn0VT9qhIYbgc7Ep4jpOHbqljteya7KJjRotcPbEeOL986h6ehYEby8FsB6x-eq3MZ8amCAdB_en6nqE6HC491nNXRRrYgh3VaSmeIcK9LWgXJpdi16lCPB1ynwukgEYiYHJjgpPYM")`}}></div>
            </div>
          </div>
          <button className="md:hidden flex items-center justify-center rounded-full h-10 w-10 bg-primary/20 hover:bg-primary/30 text-gray-900 dark:text-white transition-colors">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </header>
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-8 lg:py-12">
          <div className="flex flex-wrap justify-between gap-4 pb-8">
            <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Notifications & Alerts</h1>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Your Activity</h2>
                <button className="text-sm font-medium text-primary hover:underline">Mark all as read</button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 pl-4 pr-4 text-gray-900 dark:text-white">
                  <p className="text-sm font-medium leading-normal">All</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-500/10 hover:bg-gray-500/20 dark:bg-white/10 dark:hover:bg-white/20 pl-4 pr-4 text-gray-700 dark:text-gray-300">
                  <p className="text-sm font-medium leading-normal">Winnings</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-500/10 hover:bg-gray-500/20 dark:bg-white/10 dark:hover:bg-white/20 pl-4 pr-4 text-gray-700 dark:text-gray-300">
                  <p className="text-sm font-medium leading-normal">Reminders</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-500/10 hover:bg-gray-500/20 dark:bg-white/10 dark:hover:bg-white/20 pl-4 pr-4 text-gray-700 dark:text-gray-300">
                  <p className="text-sm font-medium leading-normal">Promotions</p>
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex gap-4 bg-primary/20 dark:bg-primary/20 border border-primary/50 rounded p-4 justify-between items-center transition-all hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="text-primary flex items-center justify-center rounded-lg bg-background-light dark:bg-background-dark shrink-0 size-12">
                      <span className="material-symbols-outlined text-3xl">trophy</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-gray-900 dark:text-white text-base font-bold leading-normal">Congratulations! You Won!</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">You won $50 in the Mega Millions Draw.</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm font-normal leading-normal mt-1">Today, 10:35 AM</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <div className="flex size-7 items-center justify-center">
                      <div className="size-2.5 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 bg-gray-500/5 dark:bg-white/5 border border-transparent dark:hover:border-white/10 hover:border-black/10 rounded p-4 justify-between items-center transition-all hover:bg-gray-500/10 dark:hover:bg-white/10">
                  <div className="flex items-start gap-4">
                    <div className="text-gray-700 dark:text-gray-300 flex items-center justify-center rounded-lg bg-gray-500/10 dark:bg-white/10 shrink-0 size-12">
                      <span className="material-symbols-outlined">notifications_active</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Jackpot Reminder</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Tonight&apos;s Powerball Jackpot is an estimated $200 Million. Get your tickets!</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm font-normal leading-normal mt-1">Yesterday, 8:00 PM</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <div className="flex size-7 items-center justify-center">
                      <div className="size-2.5 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 bg-gray-500/5 dark:bg-white/5 border border-transparent dark:hover:border-white/10 hover:border-black/10 rounded p-4 justify-between items-center transition-all hover:bg-gray-500/10 dark:hover:bg-white/10 opacity-60">
                  <div className="flex items-start gap-4">
                    <div className="text-gray-700 dark:text-gray-300 flex items-center justify-center rounded-lg bg-gray-500/10 dark:bg-white/10 shrink-0 size-12">
                      <span className="material-symbols-outlined">confirmation_number</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">Purchase Confirmed</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Your recent ticket purchase is confirmed.</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm font-normal leading-normal mt-1">2 days ago</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <div className="flex size-7 items-center justify-center"></div>
                  </div>
                </div>
                <div className="flex gap-4 bg-gray-500/5 dark:bg-white/5 border border-transparent dark:hover:border-white/10 hover:border-black/10 rounded p-4 justify-between items-center transition-all hover:bg-gray-500/10 dark:hover:bg-white/10 opacity-60">
                  <div className="flex items-start gap-4">
                    <div className="text-gray-700 dark:text-gray-300 flex items-center justify-center rounded-lg bg-gray-500/10 dark:bg-white/10 shrink-0 size-12">
                      <span className="material-symbols-outlined">campaign</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-gray-900 dark:text-white text-base font-medium leading-normal">New Promotion</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Double your points on all scratchers this weekend!</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm font-normal leading-normal mt-1">4 days ago</p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <div className="flex size-7 items-center justify-center"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-1 mt-10 lg:mt-0">
              <div className="sticky top-28 bg-gray-500/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-lg p-6 space-y-8">
                <h3 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Notification Preferences</h3>
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200">How We Notify You</h4>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between cursor-pointer" htmlFor="emailToggle">
                      <span className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">mail</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</span>
                      </span>
                      <input defaultChecked className="sr-only peer" id="emailToggle" type="checkbox"/>
                      <div className="relative w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer" htmlFor="smsToggle">
                      <span className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">sms</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">SMS</span>
                      </span>
                      <input className="sr-only peer" id="smsToggle" type="checkbox"/>
                      <div className="relative w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer" htmlFor="pushToggle">
                      <span className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">notifications</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Push Notifications</span>
                      </span>
                      <input defaultChecked className="sr-only peer" id="pushToggle" type="checkbox"/>
                      <div className="relative w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200">What We Notify You About</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer" htmlFor="winningNumbers">
                      <input defaultChecked className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-900 text-primary focus:ring-primary/50 dark:focus:ring-primary/60" id="winningNumbers" type="checkbox"/>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Winning Numbers</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer" htmlFor="promotionalOffers">
                      <input defaultChecked className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-900 text-primary focus:ring-primary/50 dark:focus:ring-primary/60" id="promotionalOffers" type="checkbox"/>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Promotional Offers</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer" htmlFor="drawReminders">
                      <input className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-900 text-primary focus:ring-primary/50 dark:focus:ring-primary/60" id="drawReminders" type="checkbox"/>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Draw Reminders</span>
                    </label>
                  </div>
                </div>
                <button className="w-full flex items-center justify-center h-12 px-6 bg-primary text-background-dark font-bold text-base rounded-full hover:bg-yellow-300 dark:hover:bg-yellow-500 transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

