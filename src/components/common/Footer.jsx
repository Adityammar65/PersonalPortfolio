import { Link } from "react-scroll";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowCircleUp, FaArrowLeft, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  return (
    <footer id="footer" className="mt-8 border-t border-footer-line bg-footer py-10 md:py-14">
      <div className="w-full px-5 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.55fr_0.45fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-on-surface">Get In Touch</h2>
              <p className="mt-3 text-sm text-on-surface/80 sm:text-base">
                Interested in working together or have a project in mind? I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              <a href="mailto:adityaammar65@gmail.com" target="_blank" className="flex items-center gap-3 break-all text-on-surface transition hover:text-accent">
                <MdEmail className="shrink-0 text-2xl sm:text-3xl" />
                <span className="text-sm sm:text-base">adityaammar65@gmail.com</span>
              </a>
              <a href="https://github.com/Adityammar65" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-on-surface transition hover:text-accent">
                <FaGithub className="shrink-0 text-2xl sm:text-3xl" />
                <span className="text-sm sm:text-base">Adityammar65</span>
              </a>
              <a href="https://www.linkedin.com/in/aditya-ammar-a90b93368/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-on-surface transition hover:text-accent">
                <FaLinkedin className="shrink-0 text-2xl sm:text-3xl" />
                <span className="text-sm sm:text-base">Aditya Ammar</span>
              </a>
              <a href="https://wa.me/62895366117068" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-on-surface transition hover:text-accent">
                <FaWhatsapp className="shrink-0 text-2xl sm:text-3xl" />
                <span className="text-sm sm:text-base">+62 895 3661 17068</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-6 text-xl font-semibold text-on-surface">Resources</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-footer-line bg-footer-card p-6 transition hover:border-accent hover:shadow-lg">
                <h3 className="text-xl font-semibold text-on-surface">Curriculum Vitae</h3>
                <p className="mt-3 text-sm leading-7 text-on-surface/80">
                  A detailed overview of my education, technical skills, work experience, certifications, and selected projects.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="/CV_AdityaAmmar_EN.pdf" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-accent bg-surface px-4 py-2 text-center text-sm font-semibold text-ink transition hover:bg-accent-strong hover:text-paper">
                    English
                  </a>
                  <a href="/CV_AdityaAmmar_ID.pdf" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-accent bg-surface px-4 py-2 text-center text-sm font-semibold text-ink transition hover:bg-accent-strong hover:text-paper">
                    Indonesian
                  </a>
                </div>
              </article>

              <article className="rounded-2xl border border-footer-line bg-footer-card p-6 transition hover:border-accent hover:shadow-lg">
                <h3 className="text-xl font-semibold text-on-surface">Portfolio</h3>
                <p className="mt-3 text-sm leading-7 text-on-surface/80">
                  A collection of selected projects showcasing my web development, software engineering, and UI implementation experience.
                </p>
                <a href="/Portfolio_AdityaAmmar.pdf" target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-accent-strong py-3 text-center font-semibold text-paper dark:text-nord6 transition hover:bg-accent">
                  View Portfolio
                </a>
              </article>

              <article className="rounded-2xl border border-footer-line bg-footer-card p-6 transition hover:border-accent hover:shadow-lg">
                <h3 className="text-xl font-semibold text-on-surface">Resume</h3>
                <p className="mt-3 text-sm leading-7 text-on-surface/80">
                  A concise one-page summary highlighting my skills, experience, and key achievements.
                </p>
                <a href="/Resume_AdityaAmmar.pdf" target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-accent-strong py-3 text-center font-semibold text-paper dark:text-nord6 transition hover:bg-accent">
                  View Resume
                </a>
              </article>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-footer-line pt-8 sm:flex-row">
          {isHome ? (
            <Link to="home" smooth duration={600} offset={-80} className="flex items-center gap-2 text-on-surface transition-all duration-300 hover:scale-105 hover:text-yellow text-sm sm:text-base">
              Back to Top <FaArrowCircleUp className="text-lg sm:text-xl" />
            </Link>
          ) : (
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-on-surface transition-all duration-300 hover:scale-105 hover:text-yellow text-sm sm:text-base">
              <FaArrowLeft className="text-lg sm:text-xl" /> Back
            </button>
          )}
          <span className="text-center text-sm text-on-surface sm:text-base">Made with React & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
