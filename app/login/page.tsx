import Link from "next/link";

export default function Login() {
  return (
    <div className="font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 py-5 sm:px-8 md:px-12 lg:px-20 xl:px-40 flex flex-1 justify-center items-center">
            <div className="layout-content-container flex flex-col lg:flex-row max-w-7xl flex-1 bg-white dark:bg-[#181711] shadow-xl rounded-lg overflow-hidden my-8">
              {/* Left Panel - Branding */}
              <div className="w-full lg:w-5/12 p-8 sm:p-12 flex flex-col justify-center items-center lg:items-start text-center lg:text-left bg-primary/20 relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-10" data-alt="Abstract pattern of lottery balls and confetti" style={{backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCz6V86-EK2KeUFRnO2U13UYJeXMsIOMIj1UbOwOjc7hsdKe4B86wpothEp8S-njyjl7nQA7FNvFJbgole1ASx6WnyM9DQCQLYr6voX2ihe87jvp9Cny5fQx1-hMKQ8wI3LXGJuuuTQDR5vLv_-Vf5-XnpNitMyOUys8O0wh9lwq_68lcQQvjDYy0dIuLBEJseS1L9lEqjcOL7LbuEfl1MwnjAr0sotmusRWJXsPv0Q4pjyMAE2AMM4H79BieLcbZgDNjve3Cyr8I8')`}}></div>
                <div className="relative z-10">
                  <header className="flex items-center gap-4 text-gray-900 dark:text-white mb-8">
                    <div className="size-8 text-primary">
                      <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                      </svg>
                    </div>
                    <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em]">Win Big</h2>
                  </header>
                  <h1 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white leading-tight tracking-[-0.033em] mb-4">Your Next Big Win Starts Here.</h1>
                  <p className="text-gray-700 dark:text-gray-300 text-lg">Join thousands of players and get your chance to win life-changing prizes. Secure, simple, and exciting.</p>
                </div>
              </div>
              {/* Right Panel - Form */}
              <div className="w-full lg:w-7/12 p-8 sm:p-12 flex flex-col justify-center">
                {/* Segmented Controls: Login / Register */}
                <div className="flex px-4 py-3">
                  <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-100 dark:bg-[#393628] p-1.5">
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-background-dark has-[:checked]:shadow-md has-[:checked]:text-gray-900 dark:has-[:checked]:text-white text-gray-500 dark:text-[#bab59c] text-sm font-medium leading-normal transition-colors duration-300">
                      <span className="truncate">Login</span>
                      <input defaultChecked className="invisible w-0" name="auth-toggle" type="radio" value="Login"/>
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-background-dark has-[:checked]:shadow-md has-[:checked]:text-gray-900 dark:has-[:checked]:text-white text-gray-500 dark:text-[#bab59c] text-sm font-medium leading-normal transition-colors duration-300">
                      <span className="truncate">Register</span>
                      <input className="invisible w-0" name="auth-toggle" type="radio" value="Register"/>
                    </label>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-4">
                  <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Welcome Back!</p>
                  <p className="text-gray-500 dark:text-[#bab59c] text-base font-normal leading-normal">Log in to see your latest lottery results.</p>
                </div>
                <form className="space-y-6 px-4 py-3">
                  {/* Email Field */}
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2">Email or Username</p>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#54503b] bg-gray-50 dark:bg-[#27251b] focus:border-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#bab59c] p-[15px] text-base font-normal leading-normal transition-colors duration-300" placeholder="Enter your email or username" defaultValue=""/>
                  </label>
                  {/* Password Field */}
                  <div className="flex flex-col">
                    <div className="flex justify-between items-center pb-2">
                      <p className="text-gray-800 dark:text-white text-base font-medium leading-normal">Password</p>
                      <Link className="text-sm font-medium text-primary hover:underline" href="#">Forgot Password?</Link>
                    </div>
                    <div className="relative flex w-full flex-1 items-stretch">
                      <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#54503b] bg-gray-50 dark:bg-[#27251b] focus:border-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#bab59c] p-[15px] text-base font-normal leading-normal transition-colors duration-300" placeholder="Enter your password" type="password" defaultValue=""/>
                      <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 dark:text-[#bab59c] hover:text-primary" type="button">
                        <span className="material-symbols-outlined" data-icon="Eye">visibility</span>
                      </button>
                    </div>
                  </div>
                  {/* Primary Action Button */}
                  <button className="flex w-full items-center justify-center rounded bg-primary py-4 text-center text-base font-bold text-gray-900 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-colors duration-300" type="submit">Log In</button>
                  {/* Divider */}
                  <div className="flex items-center gap-4">
                    <hr className="flex-1 border-gray-200 dark:border-[#393628]"/>
                    <span className="text-sm text-gray-500 dark:text-[#bab59c]">OR</span>
                    <hr className="flex-1 border-gray-200 dark:border-[#393628]"/>
                  </div>
                  {/* Social Logins */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button className="flex w-full items-center justify-center gap-3 rounded border border-gray-300 dark:border-[#54503b] bg-white dark:bg-[#27251b] py-3.5 text-center text-base font-medium text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-[#393628] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-colors duration-300" type="button">
                      <img alt="Google logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBblZiMWX2lvZmstrwintIAkq_DWxxrarvgrSGgeb0_-ykv_rd--5GR0Pqi5C-WUQDuwqEk7dpXU9fjjiFPEySZdAATLwT7kP2oLmxnujpUn_3hQfcf11rU8LNiat8Xjjmux9aWEx9QWwVqF1zFqtWfN7lfuf-pslxmPe2JFVS4x6ICNkkepZpWM7NO9Gkab2gvQOAy2b7Te8-N8iXl4HA-ShH1Xt2NJKmFBVxl3S5nyOitB0YQypGlOcGJIRW2Xlfor2jwKYPsTY4"/>
                      <span>Sign in with Google</span>
                    </button>
                    <button className="flex w-full items-center justify-center gap-3 rounded border border-gray-300 dark:border-[#54503b] bg-white dark:bg-[#27251b] py-3.5 text-center text-base font-medium text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-[#393628] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-colors duration-300" type="button">
                      <img alt="Facebook logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkBYZPftvBbybZtlkTIN3m2bxH-PxnNk340FVBwE5pp4yNFwIEZvnvVJ_tG2veuc56GRiAkXTBqLnWddFLNBjr6Lo5m3WlnzIX1dqixkssppxSKO09xg8v3psCEu-ijQpKQbNLoKPGjXuDxezMwuuQ-85Ic3IyPlLGrYC2LEEcxe5FeFLZQylk6vhvrmP2HrqtDCJele_goLW4woJUx2oVzB97XyiLbgwjQR337tQgPZxrYJxr2nRccKC__SUZzF7BWcUtan7PQdE"/>
                      <span>Sign in with Facebook</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

