const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy py-16">
      <div className="container-editorial">
        {/* Newsletter */}
        <div className="text-center pb-16 border-b border-sand/10">
          <h3 className="font-secondary text-2xl text-sand mb-4">
            Stay in the loop.
          </h3>
          <p className="text-sand/60 mb-8 max-w-md mx-auto">
            Monthly updates on new wines, events, and what's cooking.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-6 py-4 bg-transparent border border-sand/20 text-sand placeholder:text-sand/40 focus:outline-none focus:border-sand/50 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-sand text-navy text-sm tracking-widest uppercase font-medium hover:bg-bronze hover:text-sand transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer content */}
        <div className="pt-16 grid md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div>
            <h2 className="font-secondary text-3xl text-sand mb-4">SOL 9</h2>
            <p className="text-sand/60 text-sm">
              Pizza & Wine Bar<br />
              Thonglor, Bangkok
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3">
            <a href="#concept" className="text-sand/60 hover:text-sand transition-colors text-sm">
              Concept
            </a>
            <a href="#menu" className="text-sand/60 hover:text-sand transition-colors text-sm">
              Menu
            </a>
            <a href="#events" className="text-sand/60 hover:text-sand transition-colors text-sm">
              Private Events
            </a>
            <a href="#contact" className="text-sand/60 hover:text-sand transition-colors text-sm">
              Contact
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <a
              href="https://www.instagram.com/sol9bkk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sand/60 hover:text-sand transition-colors text-sm"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61590673659643"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sand/60 hover:text-sand transition-colors text-sm"
            >
              Facebook
            </a>
            <a href="tel:+66828747990" className="text-sand/60 hover:text-sand transition-colors text-sm">
              +66 82 874 7990
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-sand/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sand/40 text-xs">
            © {currentYear} SOL 9. All rights reserved.
          </p>
          <p className="text-sand/40 text-xs">
            Somerset Thonglor, Bangkok
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;