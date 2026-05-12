# CLEFS — Site vitrine v2

Site internet de l'association **Conciergerie Locale d'Entraide et de Facilitation Solidaire (CLEFS)**.

Conçu pour inspirer confiance, humanité et impact positif, autour des valeurs d'économie circulaire, de solidarité locale et de développement durable.

---

## Stack technique

| Technologie | Rôle |
|---|---|
| **Next.js 16** (App Router) | Framework React, SSR, routing |
| **React 19** | UI components |
| **TailwindCSS v4** | Utilitaires CSS |
| **Framer Motion** | Animations et transitions |
| **Lucide React** | Icônes SVG |
| **EmailJS** (`@emailjs/browser`) | Envoi du formulaire de contact |
| **TypeScript** | Typage statique |

---

## Structure du projet

```
clefs_v2/
├── app/
│   ├── globals.css       # Design tokens, imports Google Fonts
│   ├── icon.png          # Favicon (192x192, logo centré)
│   ├── layout.tsx        # Root layout, métadonnées SEO
│   └── page.tsx          # Page d'accueil (assemblage des sections)
├── components/
│   ├── Navbar.tsx        # Navbar flottante glassmorphism
│   ├── Hero.tsx          # Section hero, parallax, blobs animés
│   ├── About.tsx         # Mission / Objectif / Vision
│   ├── Missions.tsx      # 4 axes d'action solidaire
│   ├── WhyClefs.tsx      # 7 raisons de choisir CLEFS
│   ├── Impact.tsx        # Démarche écologique et circulaire
│   ├── Contact.tsx       # Formulaire EmailJS + infos contact
│   └── Footer.tsx        # Pied de page 4 colonnes
└── public/
    └── images/
        ├── logo.jpg               # Logo seul
        ├── logo_denomination.jpg  # Logo avec dénomination (Hero)
        └── Prospetus.jpg          # Photo association
```

---

## Design system

**Palette de couleurs**

| Rôle | Couleur | Hex |
|---|---|---|
| Vert principal | Sauge | `#6B8F71` |
| Vert CTA / accent | Profond | `#3D6B42` |
| Vert clair | Pâle | `#A8C5A0` |
| Fond clair | Crème | `#FAF8F4` |
| Fond section sombre | Forêt | `#1C2E1D` |
| Beige chaud | Naturel | `#F2EDE4` |
| Texte principal | Charbon | `#1C1C1A` |
| Texte secondaire | Gris chaud | `#6B6860` |

**Typographie**
- Titres : **Manrope** (800) — Google Fonts
- Corps : **Inter** (400/500/600) — Google Fonts

---

## Configuration EmailJS

Le formulaire de contact envoie les données via EmailJS (service SMTP OVH).

| Paramètre | Valeur |
|---|---|
| Public Key | `P_RueLmv5dz3UGmLR` |
| Service ID | `service_1qiexnc` |
| Template ID | `template_5p78rur` |

**Variables du template :**
```
{{nom}}       → Nom complet du visiteur
{{email}}     → Adresse email
{{telephone}} → Téléphone (optionnel)
{{sujet}}     → Sujet du message
{{message}}   → Corps du message
```

---

## Lancer le projet en local

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

```bash
# Build de production
npm run build

# Démarrer en production
npm start
```

---

## Déploiement

Le projet est prêt pour un déploiement sur **Vercel** (recommandé) ou tout hébergeur compatible Node.js.

```bash
# Via Vercel CLI
vercel deploy
```

---

## Contact association

- Email : contact@association-laclefs.fr
- Téléphone : 06 79 14 93 40
