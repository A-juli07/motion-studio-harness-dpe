# Marcas

Uma pasta por marca, com `marca.json` (cores, voz, fontes, falas fixas) e os arquivos de logo.
Os filmes referenciam os logos por caminho relativo (`../../marca/solar/logo-verde.png`): nunca dentro de `src/`,
que é o código copiado do sistema e não vai para o git.

- `dpe-rr/`: a instituição. Logo, brasão, voz da narração, padrões de som e formato.
- `solar/`: o sistema SOLAR. Cores oficiais do layout, logos, ícones do app, falas de abertura e fecho.

Marca nova (outro sistema da DPE): crie `marca/<sistema>/marca.json` no mesmo formato e confirme as cores com
quem cuida do sistema. Não chute: se faltar um código de cor, escreva a suposição em `_campo` e pergunte.
