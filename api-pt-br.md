---
layout: default
title: Configuração de IA
description: Como usar as explicações com IA do iScript. Em um iPhone compatível, não há nada para configurar; em outros dispositivos, uma chave do Gemini permite usar as explicações de frases.
permalink: /api-pt-br/
locale: pt_BR
page_id: api
---

> Para ouvir, praticar, revisar e usar o vocabulário, você não precisa de IA. Alguns roteiros incluídos também já vêm com explicações prontas.

## O que a IA faz

- Explicações de frases (palavras, gramática, situações de uso)
- Exemplos semelhantes e versões formal e informal
- Respostas a perguntas sobre uma frase
- Conversa com a IA na situação do seu roteiro, com correções no final
- Preenchimento das traduções que faltam em um roteiro importado

## Duas formas de usar a IA

| | IA do iPhone | Chave do Gemini |
| :-- | :-- | :-- |
| Configuração | Nenhuma | Obter uma chave e inseri-la no app |
| Explicações de frases | Sim | Sim |
| Ouvir com uma voz do Gemini | Não | Sim |
| Exemplos, versões formal e informal, perguntas | Sim | Não |
| Conversar com a IA | Sim | Não |

### IA do iPhone

Funciona em um iPhone compatível com a Apple Intelligence (iOS 27 ou posterior). A partir do iOS 27, a Apple Intelligence fica sempre ativada, então não há nada para ativar nem configurar no app, e você não precisa de chave.

O limite de uso diário é definido pela Apple. Quando ele é atingido, o app informa quando você poderá usar a IA de novo.

### Chave do Gemini

É opcional. Ao conectar uma chave, duas coisas mudam.

- As frases são lidas com uma voz do Gemini, mais natural que a voz do dispositivo.
- Quando a IA do iPhone não pode ser usada (em um iPhone não compatível ou depois que o limite do dia é atingido), o Gemini cria as explicações das frases.

## Como obter uma chave do Gemini (opcional)

1. Abra o [Google AI Studio](https://aistudio.google.com/app/apikey) e entre com a sua Conta do Google.
2. Toque em **Create API key**.
3. Copie a chave.
4. No iScript, abra **Ajustes** → **Chave do Gemini**, cole a chave e salve.

A chave fica guardada apenas no Keychain (Chaves) do seu iPhone. Ela não é incluída em arquivos de backup nem em e-mails de suporte e nunca chega ao desenvolvedor. Ao apagar a chave, as suas frases deixam de ser enviadas ao Google.

## Perguntas frequentes

### A chave do Gemini é gratuita?

O Google AI Studio tem um nível gratuito. Os limites e os preços são definidos pelo Google; confira as informações do Google ao criar a chave.

### Coloquei a chave, mas a explicação não aparece.

Verifique se não foi copiado um espaço antes ou depois da chave; se não resolver, crie uma chave nova. Se a linha Chave do Gemini, em Ajustes, mostrar “Conectada”, a chave está funcionando.

### Para onde as minhas frases são enviadas?

Com a IA do iPhone, para o modelo de IA nos servidores da Apple; com uma chave do Gemini, para o Google. Os detalhes estão na [política de privacidade](/privacy-pt-br/).
