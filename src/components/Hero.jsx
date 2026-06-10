function Hero() {
  return (
    <section className="py-16 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 sm:p-12 shadow-2xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-center">
            SUPREME TECH
          </h1>

          <p className="text-xl sm:text-2xl text-orange-100 font-semibold mb-10 text-center">
            Learning Solution
          </p>

          <div className="mx-auto mb-10 max-w-3xl">
            <picture>
              <source srcSet="/file_00000000701872.jpg" type="image/jpeg" />
              <img
                src="/file_00000000701872.svg"
                alt="Supreme Tech Learning Solution"
                className="hero-img mx-auto rounded-3xl shadow-2xl"
              />
            </picture>
          </div>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto mb-8 text-center">
            Innovation and standards fueling growth through learning. Join us and build the skills you need to succeed in tech.
          </p>

          <div className="text-center">
            <button className="form-btn px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-none transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero