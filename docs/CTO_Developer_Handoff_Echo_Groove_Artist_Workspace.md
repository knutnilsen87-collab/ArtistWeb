



# 📄 CTO / Developer Handoff: Echo Groove Artist Workspace



**Dokumentstatus:** Klar for implementering (v1.0)

**Prosjekt:** Echo Groove - Artist Admin Panel

**Designfilosofi:** "Purposeful Minimalism" / Dark Mode Liquid Glass. Grensesnittet skal føles som et high-end, taktilt presisjonsverktøy for musikkproduksjon. Sentrale stikkord er dyp velvet-lilla, frostet glass, og subtil glød som indikerer interaksjon. Designet skal fungere like godt med mus på desktop som på fysiske touch-skjermer.



---



### 1. Design Tokens (Globale CSS Variabler)



Dette er grunnmuren i designsystemet. Disse variablene skal implementeres i `:root` før bygging av komponenter starter.



```css

:root {

  /* Farger - Bakgrunn & Base */

  --bg-main: #050308; /* Absolutt mørkeste base (Nest-svart med hint av lilla) */

  --bg-sidebar-gradient: linear-gradient(180deg, rgba(10, 7, 16, 0.6) 0%, rgba(5, 3, 8, 0.8) 100%);

  

  /* Farger - Typografi */

  --text-primary: #FFFFFF; /* Hovedoverskrifter og aktiv tekst */

  --text-secondary: #A39BB0; /* Lilla-tonet grå for brødtekst og redusert kognitiv støy */

  

  /* Farger - Aksent / Brand */

  --accent-violet: #5E43A1; /* Hovedfarge for handlinger og paneler */

  --accent-violet-hover: #6B4DB8; /* Lysere for hover-states */

  --accent-violet-glow: #B286FD; /* Den lyseste tonen for ikoner og "LED"-glød */

  

  /* Farger - Glassmorphism System */

  --glass-bg: linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);

  --glass-border-base: rgba(255, 255, 255, 0.05);

  --glass-border-highlight: rgba(255, 255, 255, 0.15); /* For luminous top/left edge */

  

  /* Typografi */

  --font-family-base: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;

  

  /* Animasjon / Transitions */

  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  --transition-fast: all 0.15s ease-in-out;

}



```



---



### 2. Typografi & Rendering



For at grensesnittet skal oppleves premium, må teksten rendres sylskarpt mot den mørke bakgrunnen.



* **Primærfont:** `Inter`.

* **Font Weights:**

* `400` (Regular) for brødtekst, labels og metadata.

* `500` (Medium) for navigasjonslenker i sidebar.

* `600` (Semi-bold) for knapper og kort-titler (overskrifter i selve glasspanelene).

* `800` (Extra-bold) for store H1-overskrifter (Tittel på skjermbildet).





* **Dark Mode Rendering (Kritisk krav):** For å unngå at hvit tekst "blør" eller blir for tykk, MÅ følgende CSS ligge på `body`:

* `-webkit-font-smoothing: antialiased;`

* `-moz-osx-font-smoothing: grayscale;`







---



### 3. Ikonografi



* **Bibliotek:** Lucide Icons eller Phosphor Icons (Line/Outline varianter). Fylte (solid) ikoner skal *ikke* brukes.

* **Spesifikasjoner:** Fast størrelse på `18px` eller `20px` med en `stroke-width` på `1.5px`. Dette sikrer et elegant, tynt uttrykk.

* **Layout:** Vertikalt sentrert med teksten, separert med `gap: 12px`.



---



### 4. Kjerneeffekter (Dybde & Glass)



**A. Ambient Background (Dybdemotoren)**

For at glassmorphism skal fungere, kreves det fargebrytning i bakgrunnen.



* **Struktur:** En fastlåst `position: fixed` konteiner på `z-index: -1` som dekker hele skjermen (`100vw`, `100vh`).

* **Innhold:** To store asymmetriske "lyskuler" (divs). En i `--accent-violet` øverst til venstre, en i dyp magenta (`#A7266E`) nederst til høyre. Begge må ha ekstrem blur (`filter: blur(150px)`) og lav opacity (0.2 - 0.35) for å skape en tåkete gradient-effekt.



**B. "Liquid Glass" Paneler (Standard Kort)**

Klassen `.glass-panel` skal brukes på alle dashbord-kort og seksjoner.



* **Bakgrunn:** `--glass-bg`

* **Blur:** `backdrop-filter: blur(24px);` (Inkluder `-webkit-` prefiks).

* **Kanter (3D-effekt):** Standard 1px solid `--glass-border-base`. Topp- og venstre kant overstyres med `--glass-border-highlight` for å simulere retningsbestemt lys.

* **Skygge:** `box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);`



---



### 5. Komponentspesifikasjoner & Interaksjon



**A. Sidebar Navigasjon (`.nav-item`)**

Dimensjonert for presisjon og optimalisert for touch-skjermer.



* **Bredde:** Fast 280px.

* **Touch-targets:** Minimum `padding: 0.85rem 1rem;` for klikkbare lenker.

* **Hviletilstand (Default):** Tekst i `--text-secondary`, Ikon-opacity satt til `0.5`, transparent bakgrunn.

* **Hover-tilstand:** Bakgrunn skifter mykt til `rgba(255, 255, 255, 0.03)`. Tekst lyser opp til `--text-primary`. Ikon-opacity øker til `0.8`. Overgang: `--transition-fast`.

* **Aktiv-tilstand (Active):** * Bakgrunn: `rgba(94, 67, 161, 0.15)`.

* Border: `1px solid rgba(94, 67, 161, 0.25)`.

* Indre glød: `box-shadow: inset 0 0 20px rgba(94, 67, 161, 0.1)`.

* *Tekst forblir kritthvit, mens ikonet skifter til `--accent-violet-glow` og 1.0 opacity ("LED-lys på").*







**B. Knapper (Buttons)**



* **Primærknapp:** Bakgrunn `--accent-violet`. Glød: `box-shadow: 0 4px 20px rgba(94, 67, 161, 0.4)` pluss en tynn indre lys-kant (`inset 0 1px 1px rgba(255,255,255,0.2)`).

* *Hover:* Løftes 2px opp (`translateY(-2px)`), ekspander gløden, og øk brightness til 1.15.





* **Sekundærknapp (Ghost):** Bakgrunn `rgba(255,255,255,0.03)`, `border: 1px solid rgba(255,255,255,0.1)`, med lokal `backdrop-filter: blur(10px)`.



**C. Skjema og Inputs**

Skal fremstå "innfelt" i glasset for å fange mindre oppmerksomhet før de brukes.



* **Hviletilstand:** Bakgrunn `rgba(0,0,0,0.3)`. Innvendig skygge `box-shadow: inset 0 2px 5px rgba(0,0,0,0.2)`. Border er nesten usynlig.

* **Fokus-tilstand:** Ingen størrelsesendringer. Border fader over til `--accent-violet`. Bakgrunnen får en lilla tint (`rgba(94, 67, 161, 0.1)`), og felte får en utvendig myk glød: `box-shadow: 0 0 0 3px rgba(94, 67, 161, 0.2)`.



**D. Progresjonsbarer (Readiness)**



* **Spor:** Mørkt (`rgba(0,0,0,0.4)`) med innvendig skygge.

* **Fyll:** `--accent-violet` med en utvendig glød (`box-shadow: 0 0 15px var(--accent-violet)`) for neon/LED-effekt.



**E. Media Dropzones**



* **Hviletilstand:** `1px dashed rgba(255,255,255,0.2)`. Lett mørknet bakgrunn (`rgba(0,0,0,0.15)`).

* **Drag-over / Hover:** Border skifter umiddelbart til `solid` `--accent-violet`. Bakgrunnen fylles med svak lilla (`rgba(94, 67, 161, 0.1)`).



---



### 6. Layout & Arkitektur



* **Skjermkontroll:** Hele applikasjonen skal leve innenfor view-porten (`height: 100vh; overflow: hidden;` på `body`). Dette sikrer at plattformen føles som programvare, ikke en webside.

* **Main Content Area:** * Rulling skjer *kun* her inne (`overflow-y: auto`).

* Raus padding: `3rem` topp/bunn, `4rem` venstre/høyre. Glasset må ha rom til å puste.





* **Dashboard Grid:** * Bruk CSS Grid: `display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;`.

* Utvikler må implementere utility-klasser for å la kort spenne over flere kolonner (f.eks. bredden på "Release Details").







---



### 7. Funksjonelle Krav & UX-logikk



1. **Tekst-avkorting:** Skriv inn CSS-regler for å håndtere dynamiske tekster som blir for lange (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`). Griden skal *aldri* brekke på grunn av lange input-titler.

2. **Datovelger (Datepicker):** Nettleserens standard datepicker er ikke godkjent. Implementer et custom JS-bibliotek (f.eks. Flatpickr) og style kalendermenyen eksakt som `.glass-panel` spesifikasjonen.

3. **Hardware Akselerasjon:** Elementer som animeres på hover (spesielt paneler og knapper som ligger over uskarpe bakgrunner) MÅ ha `will-change: transform` eller `will-change: filter` implementert for å hindre at ytelsen (FPS) dropper.