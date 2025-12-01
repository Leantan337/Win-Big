import Link from "next/link";

export default function Leaderboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* TopNavBar */}
          <div className="w-full flex justify-center border-b border-solid border-white/10 dark:border-[#393628]">
            <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <header className="flex items-center justify-between whitespace-nowrap py-4">
                <div className="flex items-center gap-4 text-black dark:text-white">
                  <div className="size-6 text-primary">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                      <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                  </div>
                  <h2 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
                </div>
                <div className="hidden md:flex flex-1 justify-center gap-8">
                  <Link className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-normal hover:text-black dark:hover:text-white transition-colors" href="/">Home</Link>
                  <Link className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-normal hover:text-black dark:hover:text-white transition-colors" href="/live-draw">Lotteries</Link>
                  <Link className="text-black dark:text-white text-sm font-bold leading-normal" href="/leaderboard">Winners</Link>
                  <Link className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-normal hover:text-black dark:hover:text-white transition-colors" href="#">About Us</Link>
                </div>
                <div className="flex items-center gap-4">
                  <Link href="/dashboard" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em]">
                    <span className="truncate">Play Now</span>
                  </Link>
                  <div className="hidden sm:block bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User avatar image" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-V7k5a3jO4uv9q9hLEuDV386cTfJkryUNUqeWUOVZ_oa_hWzh8wd82yw--Cx1BxtpxI0_3VHZK-i5lLHLXCApKzoiiSBhB4-HuhDdxallJQ8ZU71QwiOWcjEtxbFSiVHGF4mGgFu_EDKowpdd5A6Uwako4ulv59oPnPxyD_GWC1PW5btXJYSU1LKfoW5MAHgBv-QMnqCdmGBEdZnQW7W30vCpEYRakx2duWW3vYOrOr51XqHukqWlAx4GvS2UQiT5rIKmRFezEkA")`}}></div>
                </div>
              </header>
            </div>
          </div>
          <main className="flex flex-1 justify-center py-10 sm:py-16">
            <div className="flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8">
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-4 p-4 text-center items-center flex-col">
                <p className="text-black dark:text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">Winners Hall of Fame</p>
                <p className="text-gray-600 dark:text-[#bab59c] text-base font-normal leading-normal">Browse through our list of lucky winners. You could be next!</p>
              </div>
              {/* SectionHeader & Card for Latest Winner */}
              <div className="mt-10 sm:mt-16">
                <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3">Latest Winner</h2>
                <div className="p-4">
                  <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 rounded-lg bg-white/50 dark:bg-[#27251b] p-6 shadow-sm">
                    <div className="flex flex-[2_2_0px] flex-col gap-4 justify-center">
                      <div className="flex flex-col gap-2">
                        <p className="text-sm font-bold uppercase tracking-wider text-primary">Draw: 15 Oct 2023</p>
                        <p className="text-black dark:text-white text-2xl font-bold leading-tight">Winner #A84X2</p>
                        <p className="text-gray-700 dark:text-[#bab59c] text-3xl sm:text-4xl font-black leading-none">Won: $1,500,000</p>
                      </div>
                      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-9 px-4 flex-row-reverse bg-gray-200 dark:bg-[#393628] text-black dark:text-white text-sm font-medium leading-normal w-fit mt-2">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                    <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1 min-h-[150px]" data-alt="Abstract golden geometric pattern" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBldDgzF_rB13zJRZJHePG6kVg8aPFXqAZgVEgRzZiYgatW1xY5YMrw1hyPKA3Op6qa_Mssibw0FUvI78JSgnTBcaQXM44MS9m61NjF0TNxuTG4EHKxIsaQB1L9XBY19rSz8vMCP6C94cnY2YlCGwDf9H_beQ3k8V_9QVt9j04afxqCpBhS_LZEfi0h0d8F7VsMzJnEe0EQkbgeM2st9wFQxoUnXuMOgGQk9XLomxJzSg5CEdttbnzOPVg1T13NDyNx8qiZQV5dF1U")`}}></div>
                  </div>
                </div>
              </div>
              {/* SectionHeader & SegmentedButtons for All Winners */}
              <div className="mt-10 sm:mt-16">
                <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">All Winners</h2>
                <div className="flex px-4 py-3">
                  <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-200 dark:bg-[#393628] p-1.5">
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-background-dark has-[:checked]:shadow-sm has-[:checked]:text-black has-[:checked]:dark:text-white text-gray-500 dark:text-[#bab59c] text-sm font-medium leading-normal transition-colors">
                      <span className="truncate">Today</span>
                      <input className="invisible w-0" name="date-filter" type="radio" value="Today"/>
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-background-dark has-[:checked]:shadow-sm has-[:checked]:text-black has-[:checked]:dark:text-white text-gray-500 dark:text-[#bab59c] text-sm font-medium leading-normal transition-colors">
                      <span className="truncate">This Week</span>
                      <input defaultChecked className="invisible w-0" name="date-filter" type="radio" value="This Week"/>
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-background-dark has-[:checked]:shadow-sm has-[:checked]:text-black has-[:checked]:dark:text-white text-gray-500 dark:text-[#bab59c] text-sm font-medium leading-normal transition-colors">
                      <span className="truncate">All-Time</span>
                      <input className="invisible w-0" name="date-filter" type="radio" value="All-Time"/>
                    </label>
                  </div>
                </div>
              </div>
              {/* Winners Table */}
              <div className="mt-4 px-4 overflow-x-auto">
                <div className="min-w-full inline-block align-middle">
                  <div className="overflow-hidden">
                    <table className="min-w-full">
                      <thead className="bg-transparent">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider" scope="col">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider" scope="col">Winner</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider" scope="col">Ticket ID</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider" scope="col">Prize Won</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">Oct 14, 2023</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black dark:text-white">Sarah J.</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">WB-...-62A9</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-black dark:text-white">$50,000</td>
                        </tr>
                        <tr className="bg-gray-50 dark:bg-white/5">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">Oct 13, 2023</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black dark:text-white">Mike R.</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">WB-...-11C4</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-black dark:text-white">$100,000</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">Oct 11, 2023</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black dark:text-white">User...F4E2</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">WB-...-9B0F</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-black dark:text-white">$25,000</td>
                        </tr>
                        <tr className="bg-gray-50 dark:bg-white/5">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">Oct 10, 2023</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black dark:text-white">David L.</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">WB-...-33D1</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-black dark:text-white">$1,000,000</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">Oct 09, 2023</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black dark:text-white">Emily P.</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">WB-...-A55E</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-black dark:text-white">$75,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-gray-200 dark:border-white/10 px-4 py-3 sm:px-6 mt-8">
                <div className="flex flex-1 justify-between sm:hidden">
                  <Link className="relative inline-flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-background-dark px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5" href="#">Previous</Link>
                  <Link className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-background-dark px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5" href="#">Next</Link>
                </div>
                <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700 dark:text-gray-400">
                      Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">97</span> results
                    </p>
                  </div>
                  <div>
                    <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                      <Link className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 focus:z-20 focus:outline-offset-0" href="#">
                        <span className="sr-only">Previous</span>
                        <span aria-hidden="true" className="material-symbols-outlined h-5 w-5">chevron_left</span>
                      </Link>
                      <Link aria-current="page" className="relative z-10 inline-flex items-center bg-primary/20 dark:bg-primary/20 text-primary dark:text-primary px-4 py-2 text-sm font-semibold focus:z-20" href="#">1</Link>
                      <Link className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-200 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 focus:z-20" href="#">2</Link>
                      <Link className="relative hidden items-center px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-200 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 focus:z-20 md:inline-flex" href="#">3</Link>
                      <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-gray-600">...</span>
                      <Link className="relative hidden items-center px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-200 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 focus:z-20 md:inline-flex" href="#">8</Link>
                      <Link className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 focus:z-20 focus:outline-offset-0" href="#">
                        <span className="sr-only">Next</span>
                        <span aria-hidden="true" className="material-symbols-outlined h-5 w-5">chevron_right</span>
                      </Link>
                    </nav>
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

