function Hero() {
  return (
    <section
      className="ac-hero-section"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(2, 6, 23, 0.82), rgba(15, 23, 42, 0.38)), url('https://plus.unsplash.com/premium_photo-1682124192684-4d2e54febce0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGVjaCUyMHNjaG9vbCUyMGZvciUyMGtpZHMlMjBob21lcGFnZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D')",
      }}
    >
      <div className="ac-hero">
        <div className="ac-hero-copy">
          <span className="ac-eyebrow">Future-ready learning</span>
          <h1>
            <span className="brand-word">APPCORE</span>
          </h1>

          <p className="ac-sub">
            Master digital skills, modern software, and tech careers with a platform built for ambitious learners.
          </p>

          <div className="ac-hero-actions">
            <button className="form-btn px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-none transition">
              Explore Courses
            </button>
            <button className="secondary-btn px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-none transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero