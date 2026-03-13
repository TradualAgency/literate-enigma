export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-800 dark:text-zinc-50 md:text-5xl">
          Hello world
        </h1>
        <h2>
          <code className="bg-white text-zinc-800 dark:text-zinc-50">
            Hello world
          </code>
        </h2>
      </main>
    </div>
  );
}
