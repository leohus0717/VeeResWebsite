# Dokumentation Leon

## React

React är ett modernt frontend javascript bibliotek som används för att bygga UI (användargränssnitt). Det är användbart för att enkelt skapa komponenter som sedan kan återanvändas, t.ex. knappar, formulär och menyer. React används ofta när man behöver snabba uppdateringar av UI:n utan att ladda om sidan.

---

## App - function react

```js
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
```

Koden bestämmer vilka komponenter som ska visas på webbsidan och i vilken ordning de renderas. App fungerar som huvudsidan och samlar alla delar av sidan.

---

## DiscordButton - function react

```js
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
```

Koden skapar en react komponent som visar en knapp som leder till en discord server. När man klickar på knappen öppnas länken i en ny flik. Komponenten kan ta emot en className för styling. I knappen visas texten "Join Our Discord" och en discord ikon i svg format.

---

## Header - function react

```js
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
```

Detta är en header komponent som visas längst upp på skärmen. Beroende på skärmstorleken finns det en meny som kan öppnas och stängas med menuOpen state. När man klickar på länkar eller loggan stängs menyn. Den visar även discord knappen både för mobil och desktop.

---

## Hero - function react

```js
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
          Seamlessly switch resolutions in milliseconds for maximum FPS, perfect compatibility across all monitors and games, and features like auto-detection, custom profiles, and one-click tweaks that no other tool provides.
        </span>
      </div>
      <div className="buttons">
        <a href="#features" className="btn">Check Features</a>
        <a href="/files/VeeResSetup.exe" download className="btn">Download</a>
      </div>
    </section>
  );
}
```

Koden skapar en hero sektion högst upp på sidan med rubrik, beskrivning och två knappar. En knapp scrollar till features och den andra laddar ner programmet.

---

## PreviewScreenshot - function react

```js
function PreviewScreenshot() {
  return (
    <div className="PreviewScreenshot">
      <img className="lean-back" src="assets/image.png" alt="" />
    </div>
  );
}
```

Koden visar en backåtlutande bild som visar hur programmet ser ut.

---

## Features - function react

```js
function Features() {
  return (
    <section id="features">
      <h1 className="features__Main">Features</h1>
      <h3 className="features__Main--Desc">Only with VeeRes</h3>

      <div className="featureList">
        <div className="feature_1 feature reverse">
          <div className="imgBox">
            <img src="assets/image2.png" alt="" />
          </div>
          <div className="feature_text">
            <h2 className="features__Title text-gradient">Customizability</h2>
            <h4 className="features__Desc">
              Editing and deleting custom resolutions just means changing the numbers and pressing the confirm button or the delete button.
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
              Adding new resolutions is as easy as just right clicking the tray icon and adding a new preset.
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
```

Koden skapar en features sektion som visar olika funktioner med bilder och text.

---

## HowItWorks - function react

```js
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
```

Koden skapar en sektion som visar steg för hur programmet införskaffas.

---

## About - function react

```js
function About() {
  return (
    <section id="about">
      <div className="about">
        <h1>Why VeeRes Was Created</h1>

        <h4>
          VeeRes is more than just a tool. It’s a response to a common frustration faced by many gamers...
        </h4>
      </div>
    </section>
  );
}
```

Koden skapar en sektion som beskriver varför programmet finns.

---

## Pricing - function react

```js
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
                <a href="/files/VeeResSetup.exe" download className="btn">Download Now</a>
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
  );
}
```

Koden skapar sektion som visar olika prisplaner och vad som ingår.

---

## CheckItem - function react

```js
function CheckItem({ children }) {
  return (
    <li className="check-item">
      <svg width="24px" height="100%" viewBox="0 0 24 24">
        <path d="M16.28 9.21L11.03 15.53L7.72 12.22" fill="currentColor" />
      </svg>
      {children}
    </li>
  );
}
```

Koden skapar ett element för varje sak som ingår med prisplanerna och lägger även till en checkikon

---

## FAQ - function react

```js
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
  );
}
```

Koden skapar en FAQ sektion med frågor och svar om programmet.

---

## CSS

### :root - CSS
```css
:root {
  --color-bg: rgb(9, 0, 20);
  --color-text: #dec4ff;
  --color-white: #ffffff;
  --color-black: #000000;
  --free-tier-bg: radial-gradient(
    ellipse at bottom,
    hsla(266, 100%, 73%, 0.425),
    hsla(0, 0%, 0%, 0.99)
  );
  --color-primary: hsl(266, 94%, 55%);
  --color-primary-light: hsl(266, 100%, 73%);
  --color-primary-border: hsla(266, 94%, 65%, 0.6);
  --color-glow: hsla(277, 87%, 53%, 0.5);
  --shadow-glow: 0px 0px 12px 4px var(--color-glow);
  --shadow-btn: 0 4px 5px hsla(277, 87%, 53%, 0.7);
  --shadow-btn-hover: 0 0px 12px 8px hsla(277, 87%, 53%, 0.5);
  --gradient-primary: radial-gradient(
    ellipse at bottom,
    var(--color-primary-light) 1%,
    var(--color-primary) 99%
  );
  --gradient-card:
    linear-gradient(#1c053a, #0b0019 24%),
    linear-gradient(#5c27a1, #36185f 32%, #2e174e);
}
```
Att sätta variabler i ":root" gör det enklare att hålla stiltemat konsekvent. Istället för att skriva samma färg på flera ställen kan man använda variabeln och om man vill ändra en färg behöver man bara ändra på ett ställe.

---

### Header - CSS
```css
header {
  position: sticky;
  top: 0;
  background-color: rgba(9, 0, 20, 0.35);
  backdrop-filter: blur(4px);
  transition: background-color 0.3s ease 0.3s;
  z-index: 100;
}

header.active {
  background-color: rgba(46, 23, 78, 1);
  transition: background-color 0.1s;
}
```
"position: sticky" gör att headern följer med när man scrollar. "backdrop-filter: blur" gör att det blir suddigt bakom så innehållet under syns lite. När mobilmenyn öppnas läggs klassen ".active" till vilket gör bakgrunden helt synlig.

---

### Navbar responsivitet - CSS
```css
.navbar {
  visibility: hidden;
  opacity: 0;
  transform: translateY(-20px);
  pointer-events: none;
  transition: 0.3s ease-in;
}

.navbar.active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  pointer-events: auto;
}
```
Tre egenskaper används tillsammans för att dölja menyn ordentligt. "opacity: 0" gör den osynlig, "pointer-events: none" gör att man inte kan klicka på den och "visibility: hidden" tar bort den från tangentbordsnavigation och skärmläsare. "transform: translateY" ger en liten animation när menyn öppnas.

---

### .btn - CSS
```css
.btn {
  border-radius: 50px;
  background: var(--gradient-primary);
  box-shadow: var(--shadow-btn);
  transition: 0.3s ease;
}

.btn:hover {
  box-shadow: var(--shadow-btn-hover);
  border-color: var(--color-primary-border);
}
```
Knapparna använder en lila gradient från variablerna i ":root". Vid hover växer färgskuggan vilket ger en lysande effekt.

---

### scroll-margin-top - CSS
```css
#features {
  scroll-margin-top: clamp(100px, 10vw, 135px);
}
```
Utan "scroll-margin-top" skulle sticky headern täcka toppen av sektionen när man klickar på en navlänk. Värdet matchar ungefär headerns höjd så sektionen hamnar precis under den.

---

### .text-gradient - CSS
```css
.text-gradient {
  background: linear-gradient(0deg, var(--color-primary), var(--color-white));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```
För att lägga en gradient på text används "background-clip: text" tillsammans med "color: transparent" vilket gör att gradienten syns genom texten istället för bakom den.

---

### Media queries - CSS
```css
@media (max-width: 1100px) { }
@media (max-width: 768px) { }
@media (max-width: 480px) { }
```
Tre mediavärden används för responsivitet. Vid "1100px" byts navbaren ut mot en hamburgarmeny. Vid "768px" staplas features och pricing korten vertikalt. Vid "480px" justeras mindre grejer som textstorlekar och FAQ-gridens kolumner.