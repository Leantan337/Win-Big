import Link from "next/link";

export default function LiveDraw() {
  return (
    <div className="font-display">
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl rounded-xl bg-white/5 backdrop-blur-2xl shadow-2xl ring-1 ring-white/10">
          <div className="flex flex-col items-center p-8 sm:p-12 md:p-16">
            {/* Animated Visual Placeholder */}
            <div className="relative mb-6 h-40 w-40">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl"></div>
              <img alt="Spinning lottery drum with colorful balls" className="h-full w-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaOoriqH_5OYoQFdL_O11_z-rxsFQowtcD5y_NIu13YowTV5fJ0YkpypzX-eB76X2PyDiLznJGxUZ_zhDBhyS6bFerU3PaQQoolBBCR6Aws8A5fMGKUES1qCkdRqazSS3Bec-iHv8QIJ05Eu7OmW1vqU-k_Ud0MhQukDl04UW-TbIhvItRIb2wGBVuDU6JNJfC0D3aoS69Du_ObJH2a9a9yU65zos6tAcGNUX2K1gqcR1ZKOUJp6BbsGRmtSPIMKBjTpNQ5ehgYcE"/>
            </div>
            {/* HeadlineText */}
            <h1 className="text-white tracking-light text-center text-3xl font-bold leading-tight sm:text-4xl">The Big One Is Coming</h1>
            {/* BodyText: Status Indicator */}
            <p className="mt-2 text-primary text-sm font-medium leading-normal tracking-wider">NEXT DRAW IN:</p>
            {/* Timer */}
            <div className="my-8 flex w-full max-w-md gap-3 sm:gap-4">
              <div className="flex flex-1 flex-col items-stretch gap-2 text-center">
                <div className="flex h-20 sm:h-24 grow items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-white text-4xl sm:text-5xl font-bold leading-tight tracking-[-0.015em]">12</p>
                </div>
                <p className="text-white/70 text-xs sm:text-sm font-normal leading-normal">Hours</p>
              </div>
              <div className="flex flex-1 flex-col items-stretch gap-2 text-center">
                <div className="flex h-20 sm:h-24 grow items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-white text-4xl sm:text-5xl font-bold leading-tight tracking-[-0.015em]">34</p>
                </div>
                <p className="text-white/70 text-xs sm:text-sm font-normal leading-normal">Minutes</p>
              </div>
              <div className="flex flex-1 flex-col items-stretch gap-2 text-center">
                <div className="flex h-20 sm:h-24 grow items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-white text-4xl sm:text-5xl font-bold leading-tight tracking-[-0.015em]">56</p>
                </div>
                <p className="text-white/70 text-xs sm:text-sm font-normal leading-normal">Seconds</p>
              </div>
            </div>
            {/* BodyText */}
            <p className="text-white/70 text-center text-base font-normal leading-normal">Next Estimated Jackpot</p>
            {/* PageHeading */}
            <p className="text-primary text-5xl sm:text-6xl font-black leading-tight tracking-[-0.033em] mt-2 mb-8">$1,500,000</p>
            {/* SingleButton: CTA */}
            <div className="flex w-full justify-center">
              <Link href="/dashboard" className="flex min-w-[84px] w-full max-w-xs cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] transition-transform hover:scale-105">
                <span className="truncate">Buy Tickets</span>
              </Link>
            </div>
            {/* Footer Link */}
            <div className="mt-8 flex justify-center">
              <Link className="text-sm text-white/60 hover:text-white transition-colors" href="/leaderboard">View Past Results</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

