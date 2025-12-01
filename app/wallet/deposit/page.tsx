import Link from "next/link";

export default function WalletDeposit() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 dark:border-b-[#393628] px-4 sm:px-10 lg:px-20 py-4 font-display">
            <div className="flex items-center gap-4 text-black dark:text-white">
              <div className="size-6 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
            </div>
            <div className="hidden lg:flex flex-1 justify-center items-center gap-9">
              <Link className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white text-sm font-medium leading-normal transition-colors" href="/">Home</Link>
              <Link className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white text-sm font-medium leading-normal transition-colors" href="/live-draw">Lotteries</Link>
              <Link className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white text-sm font-medium leading-normal transition-colors" href="/leaderboard">Results</Link>
              <Link className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white text-sm font-medium leading-normal transition-colors" href="#">Promotions</Link>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-[#181711] text-sm font-bold leading-normal tracking-[0.015em] hover:brightness-110 transition-all">
                <span className="truncate">Deposit</span>
              </button>
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User avatar image" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDhxCvTjAXqq_o_VBoOi7HrbIwtEGmtCsUiPXayr3hcn-Lb994GIrC8nj1ufmoiNo2ISOqfuC4gTvrNcqTFNuvPdUZPMpAitUG3-sN0OkPwAQNeonNOY1qU5dMZEMMT4NePtFmpe0KxhWpZ-LXXbG02oydZREGU1gfJ1Lya1uQvHhFTl2q6PS2KZ8w1CISNn5VO-3vL44Xj4h3NaWPg3tBbeeGjpf5W6S2cG4ipLn6rXeezT5Mw0XMQhe7NV5ljZKHaJ1fQdYyELYY")`}}></div>
            </div>
          </header>
          <main className="px-4 sm:px-10 lg:px-20 py-10 flex flex-1 justify-center font-display">
            <div className="layout-content-container flex flex-col w-full max-w-6xl">
              <div className="flex flex-wrap justify-between gap-4 pb-8">
                <p className="text-black dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Deposit Funds</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
                {/* Left Column: Main Interaction Area */}
                <div className="lg:col-span-2 flex flex-col gap-8">
                  <div className="bg-white/50 dark:bg-[#221f10] p-6 rounded-lg">
                    <h2 className="text-black dark:text-white tracking-light text-2xl font-bold leading-tight text-left">Your Current Balance: <span className="text-primary">$12.50</span></h2>
                  </div>
                  <div className="bg-white/50 dark:bg-[#221f10] p-6 rounded-lg flex flex-col gap-6">
                    {/* Step 1: Payment Method */}
                    <div>
                      <h3 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-4">Step 1: Select Payment Method</h3>
                      <div className="flex border-b border-white/10 dark:border-[#54503b] gap-8">
                        <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-black dark:text-white gap-2 pb-[7px] pt-2.5" href="#">
                          <div className="flex items-center justify-center rounded-lg size-10">
                            <span className="material-symbols-outlined text-4xl">credit_card</span>
                          </div>
                          <p className="text-sm font-bold leading-normal tracking-[0.015em]">Credit/Debit Card</p>
                        </Link>
                        <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-neutral-500 dark:text-[#bab59c] hover:text-black dark:hover:text-white transition-colors gap-2 pb-[7px] pt-2.5" href="#">
                          <div className="flex items-center justify-center rounded-lg size-10">
                            <img className="h-6" data-alt="PayPal logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Tb6ihIxQZi2sZiE3l8huwEoTbk2svRe1XFsRRZSRIjOE2t4vH1tqsn8j-o6sgT8zSoEi3QZwj4HVl69Lgf5dYCiFVZJpCPLTdlxWBr8LWaepFx9D6PVfs4X8qs2oZIbOZSJq0lq0LBpPUgjd-b1iUejIwaLSdaFVGsZ22UanM-FgVqcKTuEad21u-63z1N5-5Vse4kBpC2gO1Mp2htDAHnAJG9zY0ZbIPjg5tZPEa57hN48SUWJhYBbpLJPlSRN_HE-5E0YMNOg"/>
                          </div>
                          <p className="text-sm font-bold leading-normal tracking-[0.015em]">PayPal</p>
                        </Link>
                        <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-neutral-500 dark:text-[#bab59c] hover:text-black dark:hover:text-white transition-colors gap-2 pb-[7px] pt-2.5" href="#">
                          <div className="flex items-center justify-center rounded-lg size-10">
                            <span className="material-symbols-outlined text-4xl">account_balance</span>
                          </div>
                          <p className="text-sm font-bold leading-normal tracking-[0.015em]">Bank Transfer</p>
                        </Link>
                      </div>
                    </div>
                    {/* Step 2: Amount */}
                    <div>
                      <h3 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-4">Step 2: Enter Amount</h3>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-grow">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 text-lg">$</span>
                          <input className="w-full h-14 pl-8 pr-4 rounded bg-neutral-100 dark:bg-black/20 border-transparent focus:border-primary focus:ring-primary text-black dark:text-white font-bold text-lg" placeholder="50.00" type="number"/>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          <button className="px-4 py-2 h-14 rounded bg-neutral-200 dark:bg-white/10 text-black dark:text-white font-bold hover:bg-primary/30 dark:hover:bg-primary/30 transition-colors">$10</button>
                          <button className="px-4 py-2 h-14 rounded bg-neutral-200 dark:bg-white/10 text-black dark:text-white font-bold hover:bg-primary/30 dark:hover:bg-primary/30 transition-colors">$25</button>
                          <button className="px-4 py-2 h-14 rounded bg-primary/30 text-black dark:text-white font-bold ring-2 ring-primary">$50</button>
                          <button className="px-4 py-2 h-14 rounded bg-neutral-200 dark:bg-white/10 text-black dark:text-white font-bold hover:bg-primary/30 dark:hover:bg-primary/30 transition-colors">$100</button>
                        </div>
                      </div>
                    </div>
                    {/* Step 3: Payment Details */}
                    <div>
                      <h3 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-4">Step 3: Payment Details</h3>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1" htmlFor="card-number">Card Number</label>
                          <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500">credit_card</span>
                            <input className="w-full h-12 pl-10 pr-4 rounded bg-neutral-100 dark:bg-black/20 border-transparent focus:border-primary focus:ring-primary text-black dark:text-white" id="card-number" placeholder="**** **** **** 1234" type="text"/>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1" htmlFor="expiry-date">Expiry Date</label>
                            <input className="w-full h-12 px-4 rounded bg-neutral-100 dark:bg-black/20 border-transparent focus:border-primary focus:ring-primary text-black dark:text-white" id="expiry-date" placeholder="MM / YY" type="text"/>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1" htmlFor="cvv">CVV</label>
                            <input className="w-full h-12 px-4 rounded bg-neutral-100 dark:bg-black/20 border-transparent focus:border-primary focus:ring-primary text-black dark:text-white" id="cvv" placeholder="***" type="text"/>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <input className="h-4 w-4 rounded border-gray-300 dark:border-neutral-600 text-primary focus:ring-primary bg-neutral-100 dark:bg-black/20" id="save-card" type="checkbox"/>
                          <label className="text-sm text-neutral-600 dark:text-neutral-300" htmlFor="save-card">Save this card for future payments</label>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 pt-4">
                      <span className="material-symbols-outlined text-base">lock</span>
                      <span>All transactions are secure and encrypted.</span>
                    </div>
                  </div>
                </div>
                {/* Right Column: Summary Panel */}
                <div className="lg:col-span-1">
                  <div className="bg-white/50 dark:bg-[#221f10] p-6 rounded-lg sticky top-10">
                    <h3 className="text-black dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-6 border-b border-white/10 dark:border-neutral-700">Transaction Summary</h3>
                    <div className="flex flex-col gap-4 py-6 text-sm">
                      <div className="flex justify-between items-center text-neutral-600 dark:text-neutral-300">
                        <span>Deposit Amount</span>
                        <span className="font-bold text-black dark:text-white">$50.00</span>
                      </div>
                      <div className="flex justify-between items-center text-neutral-600 dark:text-neutral-300">
                        <span>Processing Fee</span>
                        <span className="font-bold text-black dark:text-white">$1.50</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-6 border-t border-white/10 dark:border-neutral-700">
                      <span className="text-base font-bold text-black dark:text-white">Total Charge</span>
                      <span className="text-xl font-bold text-primary">$51.50</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded bg-primary/20 mt-2">
                      <span className="text-base font-medium text-black dark:text-white">New Wallet Balance</span>
                      <span className="text-lg font-bold text-black dark:text-white">$62.50</span>
                    </div>
                    <button className="w-full mt-8 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-[#181711] text-base font-bold leading-normal tracking-[0.015em] hover:brightness-110 transition-all">
                      <span className="truncate">Confirm Deposit</span>
                    </button>
                    <div className="flex items-center justify-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 pt-6">
                      <img className="h-3" data-alt="Visa logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuzDaln5v-aFpNaCGz4BPBweZNfXwwS5lGxXVJAW7i00uqaiWAs_HenslpcMO39qA8N6inPJ9AaodiHRNi-bFgcSI79XddM8KXQOOJ9KNlBeI7wceiFz0Bu1h4PNrrbsKRdveolvHAQX1hFNRPipvCkHBWWTcBYXhuFaGxgUAy7iWkXWPGjgPKaD_Kn0HB1ZVxk1cdq-T_9D-Fe9T7PwYmvue80oQRc-YRaMD3bR2bZvq9C0h3M9IBW4fKl_ZfVXnXJKCJpPLauG8"/>
                      <img className="h-5" data-alt="Mastercard logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBVH4EC_RNKEjSzKQJD6wfS9CRWX2RUsRSdBU5mfwrm7NroJ1cg2lDCITwqNGl4oPElzgjUGYFJJ2xBIQ__UyMBu3c6ncYDUaoHmAOmCUmRVZyxuB3sdrxRZOtTIyYUJEVDvK0BRxSUbAUUUlQPdrMRORo6CkAYso0mybPEE6Au7R-gexdh0z-dOVqJRFaCFvMIjGHtfVGdwa-aWqNi1nAm-Okanu4Xfp2hFey7_ry0tBdUcDQnENcpzvSG2OuZTOLgDhBUG2OpTQ"/>
                      <img className="h-4" data-alt="American Express logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_qNIIYohPtrgBhgyAWnFIahh5xff8GwqNvPAqsP2-RW9UwfJgAhEhDsrmWykBmINXQNAw_exGK2ddPs0hbdjga1mSTt6jSU1pBoAf_LPqAiWG5LGGVOzv_bYbMi_yXw4AppgLV8NdcjtIKaLYtyOmV4Gy_9ahjzQIRjcxi1QqgilEFBpdE5VvmZJjxH3IBoxcHZRigYQpOQw8FrTPJm2nhEJrUd_oZTT8EKKe7k0RvWTn3MG9lc_3YybNvFfQgLox64HWanp-_r8"/>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          {/* Footer */}
          <footer className="w-full bg-white/50 dark:bg-background-dark border-t border-white/10 dark:border-neutral-800 mt-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-10 lg:px-20 py-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center md:text-left">
                  © 2024 Win Big. All rights reserved.<br/>
                  Please play responsibly. For help, visit Responsible Gaming resources.
                </p>
                <div className="flex gap-6 text-sm font-medium">
                  <Link className="text-neutral-600 dark:text-neutral-300 hover:text-primary transition-colors" href="#">Terms of Service</Link>
                  <Link className="text-neutral-600 dark:text-neutral-300 hover:text-primary transition-colors" href="#">Privacy Policy</Link>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

