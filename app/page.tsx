import Link from "next/link";

export default function Home() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-white">
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 sm:px-10 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
              {/* TopNavBar */}
              <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 dark:border-b-[#393628] px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-white">
                  <div className="size-6 text-primary">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                      <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                  </div>
                  <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
                </div>
                <div className="hidden md:flex flex-1 justify-end items-center gap-8">
                  <div className="flex items-center gap-9">
                    <Link className="text-white text-sm font-medium leading-normal" href="/">Home</Link>
                    <Link className="text-white/70 hover:text-white transition-colors text-sm font-medium leading-normal" href="/leaderboard">Leaderboard</Link>
                    <Link className="text-white/70 hover:text-white transition-colors text-sm font-medium leading-normal" href="#">How it works</Link>
                  </div>
                  <div className="flex gap-2">
                    <Link href="/login" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">Sign Up</span>
                    </Link>
                    <Link href="/login" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-[#393628] text-white text-sm font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">Login</span>
                    </Link>
                  </div>
                </div>
              </header>
              <main className="flex flex-col gap-10 md:gap-16">
                {/* HeroSection */}
                <section className="mt-10 @container">
                  <div className="@[480px]:p-4">
                    <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4" data-alt="Abstract gradient of gold and dark colors" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(24, 23, 17, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDfAG9Duf348-IU2ng6y-VbbCWmT6zdzvNq42KSzUC-vck8T1zXXaXygnmZetEt_IqOpq-U0BjzrG1_Tf8L8LzFL3a0qrtB0mLu2NJBtl2e3WLlkMoO3BkSnR8PzVKMIp7Z9y8e24pJX-Jq_9UWiHuJAwRwXJucOaOvSQW7hDub-aWvE312QJG7YaD6tPiYCKTZ8m__EcTqrEdMtL1zZUBGexFED71EFhCQZ68lJG8V0qbYJ24iVS9aNKPPXngis1XRyoRhyYmj0ZU")`}}>
                      <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">Buy a Ticket, Win Big Today!</h1>
                        <h2 className="text-white/80 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">Your chance to win millions is just a click away. Join the next draw and change your life.</h2>
                      </div>
                      <Link href="/dashboard" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                        <span className="truncate">Buy Ticket</span>
                      </Link>
                    </div>
                  </div>
                </section>
                {/* Countdown Section */}
                <section>
                  {/* SectionHeader */}
                  <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 text-center">Next Draw In:</h2>
                  {/* Timer */}
                  <div className="flex gap-4 py-6 px-4 max-w-md mx-auto">
                    <div className="flex grow basis-0 flex-col items-stretch gap-4">
                      <div className="flex h-16 sm:h-20 grow items-center justify-center rounded-lg bg-[#393628]">
                        <p className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em]">12</p>
                      </div>
                      <div className="flex items-center justify-center"><p className="text-white/70 text-sm font-normal leading-normal">Hours</p></div>
                    </div>
                    <div className="flex grow basis-0 flex-col items-stretch gap-4">
                      <div className="flex h-16 sm:h-20 grow items-center justify-center rounded-lg bg-[#393628]">
                        <p className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em]">34</p>
                      </div>
                      <div className="flex items-center justify-center"><p className="text-white/70 text-sm font-normal leading-normal">Minutes</p></div>
                    </div>
                    <div className="flex grow basis-0 flex-col items-stretch gap-4">
                      <div className="flex h-16 sm:h-20 grow items-center justify-center rounded-lg bg-[#393628]">
                        <p className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em]">56</p>
                      </div>
                      <div className="flex items-center justify-center"><p className="text-white/70 text-sm font-normal leading-normal">Seconds</p></div>
                    </div>
                  </div>
                </section>
                {/* FeatureSection */}
                <section className="flex flex-col gap-10 px-4 py-10 @container">
                  <div className="flex flex-col gap-4 text-center items-center">
                    <h1 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">Winning is as Easy as 1-2-3</h1>
                    <p className="text-white/80 text-base font-normal leading-normal max-w-[720px]">Follow these simple steps for your chance to win the grand prize.</p>
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 p-0">
                    <div className="flex flex-1 gap-4 rounded-lg border border-[#54503b] bg-[#27251b] p-6 flex-col text-center items-center">
                      <div className="text-primary" data-icon="Ticket" data-size="32px" data-weight="regular">
                        <span className="material-symbols-outlined !text-4xl">confirmation_number</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h2 className="text-white text-base font-bold leading-tight">1. Buy a Ticket</h2>
                        <p className="text-[#bab59c] text-sm font-normal leading-normal">Securely purchase your ticket online in just a few clicks.</p>
                      </div>
                    </div>
                    <div className="flex flex-1 gap-4 rounded-lg border border-[#54503b] bg-[#27251b] p-6 flex-col text-center items-center">
                      <div className="text-primary" data-icon="Clock" data-size="32px" data-weight="regular">
                        <span className="material-symbols-outlined !text-4xl">schedule</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h2 className="text-white text-base font-bold leading-tight">2. Wait for the Draw</h2>
                        <p className="text-[#bab59c] text-sm font-normal leading-normal">Stay tuned for the official draw results announced live.</p>
                      </div>
                    </div>
                    <div className="flex flex-1 gap-4 rounded-lg border border-[#54503b] bg-[#27251b] p-6 flex-col text-center items-center">
                      <div className="text-primary" data-icon="Trophy" data-size="32px" data-weight="regular">
                        <span className="material-symbols-outlined !text-4xl">emoji_events</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h2 className="text-white text-base font-bold leading-tight">3. Win Big</h2>
                        <p className="text-[#bab59c] text-sm font-normal leading-normal">Check your numbers and claim your prize if you're the lucky winner.</p>
                      </div>
                    </div>
                  </div>
                </section>
              </main>
              {/* Footer */}
              <footer className="mt-16 border-t border-solid border-white/10 dark:border-t-[#393628] pt-10 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex flex-col gap-4">
                    <h3 className="text-white font-bold">Contact Us</h3>
                    <ul className="flex flex-col gap-2 text-sm text-white/70">
                      <li><a className="hover:text-white" href="mailto:support@winbig.com">support@winbig.com</a></li>
                      <li><a className="hover:text-white" href="tel:+1234567890">+1 (234) 567-890</a></li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-white font-bold">Legal</h3>
                    <ul className="flex flex-col gap-2 text-sm text-white/70">
                      <li><Link className="hover:text-white" href="#">Terms of Service</Link></li>
                      <li><Link className="hover:text-white" href="#">Privacy Policy</Link></li>
                      <li><p>Permit ID: #123-456-7890</p></li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-white font-bold">Follow Us</h3>
                    <div className="flex gap-4">
                      <a className="text-white/70 hover:text-white" data-alt="Facebook icon" href="#">
                        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path></svg>
                      </a>
                      <a className="text-white/70 hover:text-white" data-alt="Twitter icon" href="#">
                        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
                      </a>
                      <a className="text-white/70 hover:text-white" data-alt="Instagram icon" href="#">
                        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.163 1.943c-1.041.048-1.688.212-2.223.428a3.001 3.001 0 00-1.14 1.14c-.216.535-.38 1.182-.428 2.223-.046 1.002-.058 1.328-.058 3.29s.012 2.288.058 3.29c.048 1.041.212 1.688.428 2.223a3.001 3.001 0 001.14 1.14c.535.216 1.182.38 2.223.428 1.002.046 1.328.058 3.29.058s2.288-.012 3.29-.058c1.041-.048 1.688-.212 2.223-.428a3.001 3.001 0 001.14-1.14c.216-.535.38-1.182.428-2.223.046-1.002.058-1.328.058-3.29s-.012-2.288-.058-3.29c-.048-1.041-.212-1.688-.428-2.223a3.001 3.001 0 00-1.14-1.14c-.535-.216-1.182-.38-2.223-.428-1.002-.046-1.328-.058-3.29-.058z" fillRule="evenodd"></path><path d="M12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z"></path></svg>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-white/50 mt-10">
                  <p>© 2024 Win Big. All rights reserved.</p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

