---
name: recursos-serie-oleno-nesta-maquina
description: "Onde ficam, nesta máquina, a chave do ElevenLabs e as fotos da série de prestação de contas do Dr. Oleno"
metadata:
  node_type: memory
  type: reference
  originSessionId: 5027a8ca-cde9-4b7f-b33a-58d20939b494
  modified: 2026-12-15T17:45:40.237Z
---

- Chave do ElevenLabs: a Ana Julia pediu (15/12/2026) para pegar a do harness antigo, `C:\Users\01693366207\motion-studio-harness\.env`. Lá ela está escrita com `:`; o `motor/voz_elevenlabs.mjs` só lê `ELEVENLABS_API_KEY=...` (com `=`), então é preciso regravar o `.env` do harness em uso nesse formato.
- Fotos da série: `C:\Users\01693366207\Downloads\FOTOS - VÍDEO PRESTAÇÃO DE CONTAS-20261215T125220Z-1-001\` (zip do Drive, pastas 01 a 09 por tema). O "Í" do nome vem decomposto: achar a pasta por curinga (`FOTOS*`), não pelo caminho digitado.
- Voz nesta rede (visto em 15/12/2026): a rede inspeciona o TLS e o `voz_elevenlabs.mjs` falha com "self-signed certificate in certificate chain". Rodar com `NODE_OPTIONS=--use-system-ca`; não desligar a verificação de certificado.
- Versão 2 do filme (ampliada): pastas `projetos/oleno2-*`, saída `entregas/oleno_v2_serie_completa_16x9.mp4`; a v1 (`projetos/oleno-*`, `oleno_serie_completa_16x9.mp4`) não se edita mais ([[nao-sobrescrever-video-entregue]]).
- Sem LibreOffice nem poppler aqui: para conferir um .docx, exportar PDF pelo Word (COM, PowerShell) e renderizar a página com `uv run --with pymupdf`.
- Harness da série: `C:\Users\01693366207\Downloads\motion-studio-harness_oleno\motion-studio-harness` (sem git); voz da série é o Samuel (`VOZ_ID=F6z5r8W1ZxTsvUyVlvpG`).
