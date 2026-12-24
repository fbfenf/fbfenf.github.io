---
layout: default
title: Configurar la IA
description: Cómo funcionan las explicaciones con IA en iScript. En un iPhone compatible no hay nada que configurar; en otros dispositivos, con una clave de Gemini obtienes las explicaciones de las frases.
permalink: /api-es/
locale: es_LA
page_id: api
---

> No necesitas la IA para escuchar, practicar ni repasar las frases, ni para usar el vocabulario. Además, algunos de los guiones que trae la app ya incluyen explicaciones escritas.

## Qué puedes hacer con la IA

- Ver explicaciones de las frases (palabras, gramática, en qué situaciones se usan)
- Ver ejemplos parecidos y las versiones formal e informal de una frase
- Hacer preguntas sobre una frase
- Conversar con la IA: un juego de roles en la situación de tu guion, con correcciones al final
- Completar las traducciones de un guion que importas

## Dos formas de usar la IA

| | La IA del iPhone | Clave de Gemini |
| :-- | :-- | :-- |
| Configuración | Ninguna | Obtener una clave e ingresarla |
| Explicaciones de las frases | Sí | Sí |
| Escuchar con una voz de Gemini | No | Sí |
| Ejemplos, versiones formal e informal, preguntas | Sí | No |
| Conversar con la IA | Sí | No |

### La IA del iPhone

Funciona en un iPhone compatible con Apple Intelligence (iOS 27 o posterior). A partir de iOS 27, Apple Intelligence está siempre activado, así que no hay nada que activar ni que configurar en la app, y no hace falta ninguna clave.

Apple fija cuánto puedes usarla al día. Cuando llegas al límite, la app te dice cuándo podrás usarla de nuevo.

### Una clave de Gemini

Es opcional. Si conectas una, cambian dos cosas.

- Las frases se leen con una voz de Gemini, que suena más natural que la voz del dispositivo.
- Cuando no puedes usar la IA del iPhone, ya sea porque tu iPhone no es compatible o porque alcanzaste el límite del día, Gemini escribe las explicaciones de las frases.

## Cómo obtener una clave de Gemini (opcional)

1. Abre [Google AI Studio](https://aistudio.google.com/app/apikey) e inicia sesión con tu cuenta de Google.
2. Toca **Create API key**.
3. Copia la clave.
4. En iScript, ve a **Configuración** → **Clave de Gemini (opcional)**, pégala y guárdala.

La clave se guarda únicamente en el llavero (Keychain) de tu iPhone. No se incluye en los archivos de respaldo ni en los correos de soporte, y nunca llega al desarrollador. Si eliminas la clave, tus frases dejan de enviarse a Google.

## Preguntas

### ¿La clave de Gemini es gratis?

Google AI Studio tiene un nivel gratuito. Los límites y los precios los fija Google, así que revisa sus condiciones al crear la clave.

### Ingresé una clave y la explicación sigue sin aparecer.

Revisa que no se haya copiado un espacio antes o después de la clave; si con eso no se resuelve, crea una clave nueva. Cuando la fila “Clave de Gemini (opcional)”, en Configuración, dice “Conectada”, la clave está funcionando.

### ¿A dónde se envían mis frases?

Con la IA del iPhone, al modelo de IA en los servidores de Apple; con una clave de Gemini, a Google. Los detalles están en la [política de privacidad](/privacy-es/).
