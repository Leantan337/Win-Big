import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-neutral-200 dark:border-b-[#393628] px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-neutral-800 dark:text-white">
                  <div className="size-6 text-primary">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                      <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                  </div>
                  <h2 className="text-inherit text-lg font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
                </div>
                <div className="flex flex-1 justify-end items-center gap-6 sm:gap-8">
                  <div className="hidden sm:flex items-center gap-6 md:gap-9">
                    <Link className="text-neutral-600 dark:text-neutral-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="/">Home</Link>
                    <Link className="text-neutral-800 dark:text-white hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="/live-draw">Draws</Link>
                    <Link className="text-neutral-600 dark:text-neutral-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="/leaderboard">Results</Link>
                  </div>
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User avatar image" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAhQ__weTP8XEIrUlhSRfnuWfBtJL0a-l6S3nGLT9O3IWHZTJmCl_X-Ac_rwfd6gOj0FsA9-srMH9Ir7h8yCZQC5MP9Bh6QqW02NjpwN0h4WbMLZVlN8jAZSHmwvpVDYe1t6aak5609YflKdg7rSzXD2HxqGyL2az9rdZANtWDG8NP3phPPBzM9o1hOIsmqK2GZh5k-SGfnQgDgWEx5xBVYIne-e8TlA1qqiZ7zkpSFJpCKzXiKarKFln0ErAN28qmfc08tgZRmebc")`}}></div>
                </div>
              </header>
              <main className="flex flex-col gap-8 mt-8">
                <div className="flex flex-wrap justify-between gap-3 p-4">
                  <p className="text-neutral-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Dashboard</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                  <div className="md:col-span-1">
                    <h2 className="text-neutral-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">My Wallet</h2>
                    <div className="flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#27251b] p-4 shadow-sm">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <p className="text-neutral-900 dark:text-white text-2xl font-bold leading-tight">$50.00</p>
                          <p className="text-neutral-500 dark:text-[#bab59c] text-sm font-normal leading-normal">Current Balance</p>
                        </div>
                        <Link href="/wallet/deposit" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary/20 dark:bg-[#393628] text-primary dark:text-white text-sm font-medium leading-normal w-fit hover:bg-primary/30 dark:hover:bg-primary/80 dark:hover:text-black transition-colors">
                          <span className="truncate">Deposit</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <h2 className="text-neutral-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Get Your Tickets for the Next Draw</h2>
                    <div className="bg-white dark:bg-[#27251b] rounded-xl p-6 shadow-sm">
                      <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                          <p className="text-neutral-500 dark:text-[#bab59c]">Number of Tickets</p>
                          <div className="flex items-center gap-2">
                            <button className="flex items-center justify-center size-8 rounded-full bg-neutral-200 dark:bg-[#393628] text-neutral-600 dark:text-white hover:bg-neutral-300 dark:hover:bg-[#4a4635]">-</button>
                            <input className="w-16 text-center bg-transparent border-0 text-neutral-900 dark:text-white p-0" type="text" defaultValue="1"/>
                            <button className="flex items-center justify-center size-8 rounded-full bg-neutral-200 dark:bg-[#393628] text-neutral-600 dark:text-white hover:bg-neutral-300 dark:hover:bg-[#4a4635]">+</button>
                          </div>
                        </div>
                        <div className="border-t border-neutral-200 dark:border-[#393628]"></div>
                        <div className="flex items-center justify-between">
                          <p className="text-neutral-500 dark:text-[#bab59c]">Price Per Ticket</p>
                          <p className="text-neutral-900 dark:text-white font-medium">$2.00</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-neutral-500 dark:text-[#bab59c] font-bold">Total Cost</p>
                          <p className="text-neutral-900 dark:text-white font-bold text-xl">$2.00</p>
                        </div>
                        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-black gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:brightness-90 transition-all">
                          <span className="material-symbols-outlined">confirmation_number</span>
                          <span>Buy Tickets</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-4">
                  <h2 className="text-neutral-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">My Tickets</h2>
                  <div className="bg-white dark:bg-[#27251b] rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="border-b border-neutral-200 dark:border-[#393628]">
                          <tr>
                            <th className="p-4 text-sm font-medium text-neutral-500 dark:text-[#bab59c]">Ticket ID</th>
                            <th className="p-4 text-sm font-medium text-neutral-500 dark:text-[#bab59c]">Draw Date</th>
                            <th className="p-4 text-sm font-medium text-neutral-500 dark:text-[#bab59c]">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-neutral-200 dark:border-[#393628]">
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300 font-mono">#A8B-3C5-F9E</td>
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300">Oct 28, 2023</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 dark:bg-green-900/40 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300">
                                <span className="size-1.5 rounded-full bg-green-500"></span>
                                Won
                              </span>
                            </td>
                          </tr>
                          <tr className="border-b border-neutral-200 dark:border-[#393628]">
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300 font-mono">#G2H-7J1-K4L</td>
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300">Nov 04, 2023</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 dark:bg-yellow-900/40 px-2 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-300">
                                <span className="size-1.5 rounded-full bg-yellow-500"></span>
                                Pending
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300 font-mono">#M6N-8P0-Q3R</td>
                            <td className="p-4 text-sm text-neutral-800 dark:text-neutral-300">Nov 04, 2023</td>
                            <td className="p-4 text-sm">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 dark:bg-yellow-900/40 px-2 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-300">
                                <span className="size-1.5 rounded-full bg-yellow-500"></span>
                                Pending
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

