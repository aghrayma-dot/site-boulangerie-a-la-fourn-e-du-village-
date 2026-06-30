# PRD — À la Fournée du Village (Site vitrine boulangerie)

## Problem Statement
Site vitrine moderne & élégant pour la boulangerie "À la Fournée du Village" (Gennevilliers) avec toutes les sections d'un site vitrine.

## Architecture
- Frontend: React (CRA + craco), Tailwind, shadcn/ui, lucide-react, sonner. Single-page sections.
- Backend: FastAPI + MongoDB. Contact endpoint `/api/contact` (POST stores message + optional Resend email; GET lists).
- Design: Organic & Earthy light theme, Cormorant Garamond + Outfit fonts.

## Business Info (static)
- Adresse: 63 rue Pierre Timbaud, Gennevilliers · Tél: 06 47 98 40 16
- Horaires: Lun-Ven 6h30-20h (fermé mercredi), Sam-Dim 7h-20h · Places assises
- Avis: 4,1 étoiles, 354 avis

## Implemented (2026-06-30)
- Navbar sticky glass + mobile menu, Hero asymétrique, Nos Produits (3 cartes), À Propos, Galerie bento, Avis clients, Horaires & Localisation (carte Google), Formulaire de contact, Footer.
- Backend contact API: stores to Mongo, sends email via Resend if keys set.

## Refonte design premium (2026-06-30)
- Style éditorial haut de gamme : typo Fraunces (serif display) + Manrope (UI), boutons fins (radius 10px), cartes légères ombres douces, navbar transparente → glass au scroll, sections alternées blanc/crème, contraste renforcé, animations Framer Motion conservées. Structure & data-testids inchangés.

## Backlog / Next
- P1: Ajouter clé RESEND_API_KEY + OWNER_EMAIL pour activer l'envoi d'email réel.
- P2: Menu PDF téléchargeable, page commande/réservation, multilingue.
