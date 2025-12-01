export default function Admin() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* TopNavBar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-6 sm:px-10 lg:px-20 py-3 bg-background-light dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4 text-zinc-800 dark:text-white">
              <div className="size-6 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="text-zinc-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Win Big Admin Panel</h2>
            </div>
            <div className="flex flex-1 justify-end gap-4">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                <span className="material-symbols-outlined text-zinc-600 dark:text-zinc-400">notifications</span>
              </button>
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="Admin user avatar" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAeVRH8MfeV59pdtmNEFVRKe9vihTK9BWeg8i39ZdY8piaWxw0KaTLcC6jHnxzWdMJnxSr_Kazq7JPu_YpCGUVK9Gasfv-jdx7w8pYSs9vBnGbI1XCJsxSKLGgnaJV9FWacGAuhWHpKkkXrPJGRNcnheLFykWn8h6ilusGAkKFavcRAvPpz9nuzmRpqJYDS5YYYe_cNwsEvHCvLhX5q-jHEAFMqfELFPjR0Gme-tdG4vQ1zgnv-UmAfJQcAz4UkgbohByH3X27QoCQ")`}}></div>
            </div>
          </header>
          <main className="flex-1 px-4 sm:px-10 lg:px-20 py-8">
            <div className="layout-content-container flex flex-col w-full mx-auto">
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-3 p-4">
                <h1 className="text-zinc-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Lottery Draw Management</h1>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                {/* Left Column: Draw Controls */}
                <div className="flex flex-col gap-8">
                  {/* SectionHeader */}
                  <h2 className="text-zinc-800 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4">Current Draw Controls</h2>
                  {/* Card */}
                  <div className="p-4">
                    <div className="flex flex-col items-stretch justify-start rounded bg-zinc-100 dark:bg-zinc-900/50 p-6 gap-6">
                      <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2">
                        <div className="flex items-center justify-between">
                          <p className="text-zinc-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Draw Status</p>
                          <span className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
                            <span className="size-2 rounded-full bg-green-500"></span>
                            Active
                          </span>
                        </div>
                        <p className="text-zinc-600 dark:text-zinc-400 text-base font-normal leading-normal">Next Draw In:</p>
                      </div>
                      {/* Timer */}
                      <div className="flex gap-4">
                        <div className="flex grow basis-0 flex-col items-stretch gap-2">
                          <div className="flex h-20 grow items-center justify-center rounded bg-zinc-200 dark:bg-zinc-800">
                            <p className="text-zinc-900 dark:text-white text-4xl font-bold leading-tight tracking-[-0.015em]">12</p>
                          </div>
                          <div className="flex items-center justify-center"><p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal">Hours</p></div>
                        </div>
                        <div className="flex grow basis-0 flex-col items-stretch gap-2">
                          <div className="flex h-20 grow items-center justify-center rounded bg-zinc-200 dark:bg-zinc-800">
                            <p className="text-zinc-900 dark:text-white text-4xl font-bold leading-tight tracking-[-0.015em]">34</p>
                          </div>
                          <div className="flex items-center justify-center"><p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal">Minutes</p></div>
                        </div>
                        <div className="flex grow basis-0 flex-col items-stretch gap-2">
                          <div className="flex h-20 grow items-center justify-center rounded bg-zinc-200 dark:bg-zinc-800">
                            <p className="text-zinc-900 dark:text-white text-4xl font-bold leading-tight tracking-[-0.015em]">56</p>
                          </div>
                          <div className="flex items-center justify-center"><p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal">Seconds</p></div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 pt-4">
                        <button className="flex items-center justify-center gap-2 rounded-full bg-red-500/90 hover:bg-red-500 text-white font-bold h-12 text-base px-6 transition-colors">
                          <span className="material-symbols-outlined">stop_circle</span>
                          Stop Draw Manually
                        </button>
                        <button className="flex items-center justify-center gap-2 rounded-full bg-primary/20 hover:bg-primary/30 text-primary font-bold h-12 text-base px-6 transition-colors">
                          <span className="material-symbols-outlined">play_circle</span>
                          Start Next Draw
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Middle Column: Sold Tickets */}
                <div className="flex flex-col gap-8">
                  {/* SectionHeader */}
                  <div className="flex justify-between items-baseline px-4">
                    <h2 className="text-zinc-800 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Tickets Sold</h2>
                    <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium">8,192 Tickets</p>
                  </div>
                  {/* Table Card */}
                  <div className="rounded bg-zinc-100 dark:bg-zinc-900/50 p-2 sm:p-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="border-b border-zinc-200 dark:border-zinc-700">
                          <tr>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">Ticket ID</th>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">Timestamp</th>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">User ID</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">#T5A1-B3E9</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400">12:34:56 PM</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400 font-mono">USR-7C6D</td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">#T2C8-D7F0</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400">12:34:12 PM</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400 font-mono">USR-A2B3</td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">#T9F4-A1B2</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400">12:33:59 PM</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400 font-mono">USR-F8E7</td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">#T6G3-H4I5</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400">12:33:01 PM</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400 font-mono">USR-I5H4</td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">#T3D9-E8A1</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400">12:32:45 PM</td>
                            <td className="p-4 text-sm text-zinc-500 dark:text-zinc-400 font-mono">USR-D9C8</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                {/* Right Column: Winners */}
                <div className="flex flex-col gap-8">
                  {/* SectionHeader */}
                  <div className="flex justify-between items-baseline px-4">
                    <h2 className="text-zinc-800 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Winners of Last Draw</h2>
                  </div>
                  {/* Table Card */}
                  <div className="rounded bg-zinc-100 dark:bg-zinc-900/50 p-2 sm:p-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="border-b border-zinc-200 dark:border-zinc-700">
                          <tr>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">User ID</th>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">Prize</th>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">Status</th>
                            <th className="p-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">USR-F8E7</td>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-medium">$1,000</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">Paid</span>
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-zinc-400 dark:text-zinc-500 text-sm font-medium cursor-not-allowed" disabled>Payout</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">USR-A2B3</td>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-medium">$500</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-400">Pending</span>
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-primary hover:underline text-sm font-medium">Trigger Payout</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">USR-7C6D</td>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-medium">$250</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">Failed</span>
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-primary hover:underline text-sm font-medium">Retry Payout</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">USR-I5H4</td>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-medium">$100</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">Paid</span>
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-zinc-400 dark:text-zinc-500 text-sm font-medium cursor-not-allowed" disabled>Payout</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-mono">USR-D9C8</td>
                            <td className="p-4 text-sm text-zinc-700 dark:text-zinc-200 font-medium">$50</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">Paid</span>
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-zinc-400 dark:text-zinc-500 text-sm font-medium cursor-not-allowed" disabled>Payout</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

