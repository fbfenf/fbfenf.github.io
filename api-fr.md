---
layout: default
title: Réglages de l’IA
description: Comment fonctionnent les explications par IA dans iScript. Sur un iPhone compatible, il n’y a rien à régler ; sur les autres appareils, une clé Gemini permet d’obtenir les explications de phrases.
permalink: /api-fr/
locale: fr_FR
page_id: api
---

> L’écoute, les exercices, la révision et le vocabulaire fonctionnent sans IA. Certains scripts inclus sont aussi fournis avec des explications déjà rédigées.

## Ce que l’IA apporte

- Les explications de phrases (mots, grammaire, situations où la phrase s’emploie)
- Des exemples similaires, et les versions formelle et familière d’une phrase
- Des réponses à vos questions sur une phrase
- « Discuter avec l’IA » : un jeu de rôle dans la situation de votre script, avec des corrections à la fin
- Les traductions manquantes d’un script que vous importez

## Deux façons d’utiliser l’IA

| | L’IA de l’iPhone | Clé Gemini |
| :-- | :-- | :-- |
| Réglage | Aucun | Obtenir une clé et la saisir |
| Explications de phrases | Oui | Oui |
| Écoute avec une voix Gemini | Non | Oui |
| Exemples, versions formelle et familière, questions | Oui | Non |
| Discuter avec l’IA | Oui | Non |

### L’IA de l’iPhone

Elle fonctionne sur un iPhone compatible avec Apple Intelligence (iOS 27 ou version ultérieure). À partir d’iOS 27, Apple Intelligence est toujours activée : il n’y a donc rien à activer, rien à régler dans l’app, et aucune clé à saisir.

La limite d’utilisation quotidienne est fixée par Apple. Quand vous l’atteignez, l’app vous indique à quel moment vous pourrez de nouveau utiliser l’IA.

### Une clé Gemini

Elle est facultative. En connecter une change deux choses.

- Les phrases sont lues avec une voix Gemini, plus naturelle que la voix de l’appareil.
- Quand l’IA de l’iPhone ne peut pas être utilisée, c’est Gemini qui rédige les explications de phrases : sur un iPhone non compatible, ou une fois la limite du jour atteinte.

## Obtenir une clé Gemini (facultatif)

1. Ouvrez [Google AI Studio](https://aistudio.google.com/app/apikey) et connectez-vous avec votre compte Google.
2. Touchez **Create API key**.
3. Copiez la clé.
4. Dans iScript, allez dans **Réglages** → **Clé Gemini (facultative)**, collez la clé et enregistrez-la.

La clé est conservée uniquement dans le trousseau de votre iPhone. Elle ne figure ni dans les fichiers de sauvegarde ni dans les e-mails d’assistance, et ne parvient jamais au développeur. Si vous supprimez la clé, plus rien n’est envoyé à Google.

## Questions

### La clé Gemini est-elle gratuite ?

Google AI Studio propose une offre gratuite. Les limites et les tarifs sont fixés par Google : vérifiez ce qu’indique Google au moment de créer la clé.

### J’ai saisi une clé, mais je n’obtiens toujours pas d’explication.

Vérifiez qu’aucun espace n’a été copié avant ou après la clé ; si cela ne suffit pas, créez une nouvelle clé. Quand la ligne « Clé Gemini (facultative) » des Réglages indique « Connectée », la clé fonctionne.

### Où mes phrases sont-elles envoyées ?

Avec l’IA de l’iPhone, au modèle d’Apple hébergé sur ses serveurs ; avec une clé Gemini, à Google. Les détails figurent dans la [politique de confidentialité](/privacy-fr/).
