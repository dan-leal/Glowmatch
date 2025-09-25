"use client";

export default function SignInForm() {
  return (
    <div className="relative my-6 flex w-96 flex-col rounded-lg border border-slate-200 bg-white shadow-xs">
      <div className="relative m-2.5 flex h-24 items-center justify-center rounded-md bg-slate-800 text-white">
        <h3 className="text-2xl">Sign In</h3>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="w-full max-w-sm min-w-[200px]">
          <label className="mb-2 block text-sm text-slate-600">Email</label>
          <input
            type="email"
            className="ease w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-xs transition duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow-sm focus:outline-hidden"
            placeholder="Your Email"
          />
        </div>

        <div className="w-full max-w-sm min-w-[200px]">
          <label className="mb-2 block text-sm text-slate-600">Password</label>
          <input
            type="password"
            className="ease w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-xs transition duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow-sm focus:outline-hidden"
            placeholder="Your Password"
          />
        </div>

        <div className="mt-2 inline-flex items-center">
          <label
            className="relative flex cursor-pointer items-center"
            htmlFor="check-2"
          >
            <input
              type="checkbox"
              className="peer h-5 w-5 cursor-pointer appearance-none rounded-sm border border-slate-300 shadow-sm transition-all checked:border-slate-800 checked:bg-slate-800 hover:shadow-md"
              id="check-2"
            />
            <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform text-white opacity-0 peer-checked:opacity-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </span>
          </label>
          <label
            className="ml-2 cursor-pointer text-sm text-slate-600"
            htmlFor="check-2"
          >
            Remember Me
          </label>
        </div>
      </div>
      <div className="p-6 pt-0">
        <button
          className="w-full rounded-md border border-transparent bg-slate-800 px-4 py-2 text-center text-sm text-white shadow-md transition-all hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="button"
        >
          Sign In
        </button>
        <p className="mt-6 flex justify-center text-sm text-slate-600">
          Don&apos;t have an account?
          <a
            href="#signup"
            className="ml-1 text-sm font-semibold text-slate-700 underline"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
