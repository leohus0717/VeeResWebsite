ReactDOM.createRoot(document.querySelector("main")).render(<App />);

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <PreviewScreenshot />
      <Features />
      <HowItWorks />
      <About />
      <Pricing />
      <FAQ />
    </div>
  );
}

function DiscordButton({ className }) {
  return (
    <a
      href="https://discord.veebee.cc"
      target="_blank"
      className={className ? `discord-link ${className}` : "discord-link"}
    >
      <div className="btn">
        <span>Join Our Discord</span>
        <svg
          viewBox="0 0 256 199"
          className="discord-icon"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid"
        >
          <path
            d="M216.856 16.597A208.502 208.502 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046-19.692-2.961-39.203-2.961-58.533 0-1.832-4.4-4.55-9.933-6.846-14.046a207.809 207.809 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161.094 161.094 0 0 0 79.735 175.3a136.413 136.413 0 0 1-21.846-10.632 108.636 108.636 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a131.66 131.66 0 0 0 5.355 4.237 136.07 136.07 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848 21.142-6.58 42.646-16.637 64.815-33.213 5.316-56.288-9.08-105.09-38.056-148.36ZM85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2c12.867 0 23.236 11.804 23.015 26.2.02 14.375-10.148 26.18-23.015 26.18Zm85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2 0 14.375-10.148 26.18-23.015 26.18Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={menuOpen ? "active" : ""}>
      <a href="/" className="logo" onClick={closeMenu}>
        V E E R E S
      </a>

      <nav className={`navbar ${menuOpen ? "active" : ""}`}>
        <a href="#features" onClick={closeMenu}>Features</a>
        <a href="#HIW" onClick={closeMenu}>How It Works</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#pricing" onClick={closeMenu}>Pricing</a>
        <a href="#FAQ" onClick={closeMenu}>FAQ</a>
        <DiscordButton className="mobile-only" />
      </nav>

      <div className="header-right">
        <DiscordButton className="desktop-only" />
        <div className="menu-btn" onClick={toggleMenu}>
          <svg className="menu-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="Hero__Text">
        <span>
          <span className="text-gradient">Switch Resolutions in Seconds.</span>
          <br />
          <span>No Hassle, No Control Panel.</span>
        </span>
      </div>
      <div className="Hero__Desc">
        <span>
          Seamlessly switch resolutions in milliseconds for maximum FPS, perfect
          compatibility across all monitors and games, and features like
          auto-detection, custom profiles, and one-click tweaks that no other
          tool provides.
        </span>
      </div>
      <div className="buttons">
        <a href="#features" className="btn">Check Features</a>
        <a href="/files/VeeResSetup.exe" download className="btn">Download</a>
      </div>
    </section>
  );
}

function PreviewScreenshot() {
  return (
    <div className="PreviewScreenshot">
      <img className="lean-back" src="assets/image.png" alt="" />
    </div>
  );
}

function Features() {
  return (
    <section id="features">
      <h1 className="features__Main">Features</h1>
      <h3 className="features__Main--Desc">Only with VeeRes</h3>
      <div className="featuresList">
        <div className="feature_1 feature reverse">
          <div className="imgBox">
            <img src="assets/image2.png" alt="" />
          </div>
          <div className="feature_text">
            <h2 className="features__Title text-gradient">Customizability</h2>
            <h4 className="features__Desc">
              Editing and deleting custom resolutions just means changing
              the numbers and pressing the confirm button or the delete button.
            </h4>
          </div>
        </div>
        <div className="feature_2 feature">
          <div className="imgBox">
            <img src="assets/image3.png" alt="" />
          </div>
          <div className="feature_text">
            <h2 className="features__Title text-gradient">Freedom</h2>
            <h4 className="features__Desc">
              Adding new resolutions is as easy as just right clicking the tray
              icon and adding a new preset.
            </h4>
          </div>
        </div>
        <div className="feature_3 feature reverse">
          <div className="imgBox">
            <img src="assets/image.png" alt="" />
          </div>
          <div className="feature_text">
            <h2 className="features__Title text-gradient">Choice</h2>
            <h4 className="features__Desc">
              VeeRes supports all standard resolutions and allows you to add custom ones, giving you the freedom to choose the perfect resolution for your gaming experience.
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="HIW">
      <div className="HIW-wrap">
        <h1 className="HIW__Main">How It Works</h1>
        <h3 className="HIW__Main--Desc">Simple, Fast, and Reliable</h3>
        <div className="cardList">
          <div className="HIW__card card_1">
            <div className="HIW__card--img">
              <div className="imgBox">
                <img src="assets/buy.png" alt="" />
              </div>
            </div>
            <div className="stepButton">
              <span className="text-gradient">STEP 1</span>
            </div>
            <div className="HIW__card--text">
              <h2>Get VeeRes</h2>
              <h4>
                Make the easy choice of downloading the application for free
              </h4>
            </div>
          </div>
          <div className="HIW__card card_2">
            <div className="HIW__card--img">
              <div className="imgBox">
                <img src="assets/install.png" alt="" />
              </div>
            </div>
            <div className="stepButton">
              <span className="text-gradient">STEP 2</span>
            </div>
            <div className="HIW__card--text">
              <h2>Install it</h2>
              <h4>
                The installation process is as simple as just clicking the
                downloaded file and following the instructions
              </h4>
            </div>
          </div>
          <div className="HIW__card card_3">
            <div className="HIW__card--img">
              <div className="imgBox">
                <img src="assets/play.png" alt="" />
              </div>
            </div>
            <div className="stepButton">
              <span className="text-gradient">STEP 3</span>
            </div>
            <div className="HIW__card--text">
              <h2>Enjoy!</h2>
              <h4>
                Seamlessly switch resolutions in milliseconds. No hassle, no control panel, just pure performance.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="about">
        <h1>Why VeeRes Was Created</h1>

        <h4>
          VeeRes is more than just a tool. It’s a response to a common frustration faced by many gamers. We noticed that switching resolutions, something that should be simple, often requires navigating through layers of system menus, control panels, or game-specific settings. This process can be time consuming, confusing, and sometimes even discouraging for players who just want to focus on what matters most... the game itself.

          <br /><br />

          Our journey began with a simple goal: to make resolution switching effortless. We wanted a solution that is not only fast and reliable but also intuitive so that gamers of all experience levels can use it without any technical hurdles. VeeRes was created to be simple and efficient.

          <br /><br />

          At its core, VeeRes embodies the values of simplicity, efficiency and adaptability. Whether you’re a competitive gamer seeking the perfect resolution for every title or someone who simply wants a hassle-free display experience while browsing or watching media, VeeRes is designed to meet your needs. We focus on providing features that truly matter, while keeping the interface clean and easy to navigate.

          <br /><br />

          Looking ahead, our vision is to continue enhancing VeeRes, adding features that empower gamers to optimize their setups effortlessly while maintaining the simplicity that makes the tool so accessible. We believe that technology should serve the user, not the other way around. By combining performance, reliability, and user-focused design, we aim to set a new standard for resolution management tools in the gaming world.

          <br /><br />

          Ultimately, VeeRes was created to save time, reduce frustration, and elevate the gaming experience. It is a small but powerful tool designed to make every session smoother, faster, and more enjoyable. Whether you’re switching between competitive titles or experimenting with different display settings, VeeRes ensures you stay in control so you can focus on what truly matters.
        </h4>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing">
      <div className="pricing">
        <h1>Pricing</h1>
        <div className="pricingList">
          <div className="pricing__card">
            <div className="pricing__card--top">
              <h2>Free</h2>
              <h3>Beginner</h3>
            </div>
            <div className="pricing__card--bottom">
              <div className="compare-tier-list">
                <h3 style={{ color: 'white' }}>Features:</h3>
                <ul>
                  <CheckItem>Instant resolution switching</CheckItem>
                  <CheckItem>Pre-set standard resolutions</CheckItem>
                  <CheckItem>Task tray access</CheckItem>
                  <CheckItem>Easy to use interface</CheckItem>
                  <CheckItem>Free to download</CheckItem>
                </ul>
              </div>
              <div className="btnBox">
                <a href="/files/VeeResSetup.exe" download className="btn" id="download-free-tier">Download Now</a>
              </div>
            </div>
          </div>

          <div className="pricing__card">
            <div className="pricing__card--top">
              <h2 className="text-gradient">$0.00 <span style={{ fontSize: '1rem' }}>/month</span></h2>
              <h3>Advanced</h3>
            </div>
            <div className="pricing__card--bottom">
              <div className="compare-tier-list">
                <h3 style={{ color: 'white' }}>Features:</h3>
                <ul>
                  <CheckItem>All Beginner features</CheckItem>
                  <CheckItem>Custom resolution setup</CheckItem>
                  <CheckItem>One-click switching for each game</CheckItem>
                  <CheckItem>Optimized for performance</CheckItem>
                  <CheckItem>Minimal system resources used</CheckItem>
                </ul>
              </div>
              <div className="btnBox">
                <a href="/files/VeeResSetup.exe" download className="btn">Download Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CheckItem({ children }) {
  return (
    <li className="check-item">
      <svg width="24px" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.2806 9.21937C16.3504 9.28903 16.4057 9.37175 16.4434 9.46279C16.4812 9.55384 16.5006 9.65144 16.5006 9.75C16.5006 9.84856 16.4812 9.94616 16.4434 10.0372C16.4057 10.1283 16.3504 10.211 16.2806 10.2806L11.0306 15.5306C10.961 15.6004 10.8783 15.6557 10.7872 15.6934C10.6962 15.7312 10.5986 15.7506 10.5 15.7506C10.4014 15.7506 10.3038 15.7312 10.2128 15.6934C10.1218 15.6557 10.039 15.6004 9.96938 15.5306L7.71938 13.2806C7.57865 13.1399 7.49959 12.949 7.49959 12.75C7.49959 12.551 7.57865 12.3601 7.71938 12.2194C7.86011 12.0786 8.05098 11.9996 8.25 11.9996C8.44903 11.9996 8.6399 12.0786 8.78063 12.2194L10.5 13.9397L15.2194 9.21937C15.289 9.14964 15.3718 9.09432 15.4628 9.05658C15.5538 9.01884 15.6514 8.99941 15.75 8.99941C15.8486 8.99941 15.9462 9.01884 16.0372 9.05658C16.1283 9.09432 16.211 9.14964 16.2806 9.21937ZM21.75 12C21.75 13.9284 21.1782 15.8134 20.1068 17.4168C19.0355 19.0202 17.5127 20.2699 15.7312 21.0078C13.9496 21.7458 11.9892 21.9389 10.0979 21.5627C8.20656 21.1865 6.46928 20.2579 5.10571 18.8943C3.74215 17.5307 2.81355 15.7934 2.43735 13.9021C2.06114 12.0108 2.25422 10.0504 2.99218 8.26884C3.73013 6.48726 4.97982 4.96451 6.58319 3.89317C8.18657 2.82183 10.0716 2.25 12 2.25C14.585 2.25273 17.0634 3.28084 18.8913 5.10872C20.7192 6.93661 21.7473 9.41498 21.75 12ZM20.25 12C20.25 10.3683 19.7661 8.77325 18.8596 7.41655C17.9531 6.05984 16.6646 5.00242 15.1571 4.37799C13.6497 3.75357 11.9909 3.59019 10.3905 3.90852C8.79017 4.22685 7.32016 5.01259 6.16637 6.16637C5.01259 7.32015 4.22685 8.79016 3.90853 10.3905C3.5902 11.9908 3.75358 13.6496 4.378 15.1571C5.00242 16.6646 6.05984 17.9531 7.41655 18.8596C8.77326 19.7661 10.3683 20.25 12 20.25C14.1873 20.2475 16.2843 19.3775 17.8309 17.8309C19.3775 16.2843 20.2475 14.1873 20.25 12Z" fill="currentColor"></path>
      </svg>
      {children}
    </li>
  );
}

function FAQ() {
  return (
    <section id="FAQ">
      <h1>FAQ</h1>
      <div className="faq-container">
        <div className="faq-item">
          <h3>Q: What is VeeRes?</h3>
          <h4>A: VeeRes is a software that lets you quickly switch your screen resolution without going into a control panel.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Which Windows versions does it support?</h3>
          <h4>A: VeeRes works on Windows 11 and should work on most recent Windows versions.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Can I use it on multiple monitors?</h3>
          <h4>A: Currently, VeeRes only works on your main monitor.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Do I need to restart my computer after changing resolution?</h3>
          <h4>A: No, changes take effect immediately.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Is VeeRes free?</h3>
          <h4>A: Yes! Download and use it completely free.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Does VeeRes affect game performance?</h3>
          <h4>A: VeeRes is lightweight and designed to have minimal impact on your system performance.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: Can I create my own custom resolutions?</h3>
          <h4>A: Yes, you can set up custom resolutions and switch between them easily from the task tray.</h4>
        </div>
        <div className="faq-item">
          <h3>Q: How do I return to my original resolution?</h3>
          <h4>A: You can quickly revert to your native resolution anytime through the task tray or add a native preset.</h4>
        </div>
      </div>
    </section>

  )
}