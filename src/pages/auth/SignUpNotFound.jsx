import { Link } from "react-router-dom";

function SignUpNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F9FAFB] px-4 py-12">
      <section className="w-full max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
          404 · Sahifa topilmadi
        </p>
        <h1 className="mt-4 text-3xl font-bold text-[#111827]">
          Ro'yxatdan o'tish sahifasi mavjud emas
        </h1>
        <p className="mt-3 text-base leading-7 text-[#6B7280]">
          Hozircha yangi akkaunt yaratish sahifasi topilmadi. Login sahifasiga
          qaytib, mavjud akkauntingiz bilan kirishingiz mumkin.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/auth"
            className="rounded-lg bg-[#4346EF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3538D4]"
          >
            Login sahifasiga qaytish
          </Link>
          <Link
            to="/"
            className="rounded-lg border border-[#D1D5DB] px-5 py-3 text-sm font-semibold text-[#374151] transition-colors hover:bg-white"
          >
            Bosh sahifa
          </Link>
        </div>
      </section>
    </main>
  );
}

export default SignUpNotFound;
