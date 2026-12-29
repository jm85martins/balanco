# Balanço: contagem de stock no telemóvel

Uma app web (PWA) para o balanço de fim de ano: lê-se o código de barras, diz-se ou escreve-se a quantidade, e passa-se ao produto seguinte. As leituras ficam guardadas no telemóvel e exportam-se em CSV (`codigo;quantidade`).

## Ficheiros

| Ficheiro | Para quê |
|---|---|
| `index.html` | A app (ecrã, teclado, voz, lista, exportação) |
| `numeros.js` | Percebe quantidades em português: "doze", "três caixas de doze", "2,5"… |
| `sw.js`, `manifest.webmanifest`, `icon-*` | Instalar no ecrã inicial e funcionar sem internet |

## Pôr no telemóvel (precisa de HTTPS)

**GitHub Pages (grátis, fica para sempre)**
1. Crie um repositório novo em github.com (por exemplo `balanco`).
2. *Add file → Upload files* e arraste todos os ficheiros desta pasta (menos `.claude`).
3. *Settings → Pages → Branch: main / root → Save*.
4. Ao fim de um minuto fica em `https://<utilizador>.github.io/balanco/`.

**Alternativa:** arrastar a pasta para https://app.netlify.com/drop (é preciso criar uma conta grátis para o site não ser apagado).

No telemóvel, abra o endereço no **Chrome** e, no menu ⋮, toque em **Adicionar ao ecrã principal** (ou **Instalar app**). A partir daí abre como uma app, mesmo sem internet.

## Leitor de código de barras USB

- Ligue-o com um adaptador OTG (USB-C ou micro-USB).
- O leitor tem de estar em modo **teclado (HID)** e enviar **Enter** no fim. É a configuração de fábrica da maioria dos leitores.
- A app não abre o teclado do telemóvel: usa o teclado numérico do ecrã. O botão **ABC** abre o teclado do telemóvel para códigos com letras.

## Como contar

1. Escolha o modo: **Voz**, **Teclado** ou **1 por leitura**.
2. Leia o código. Se o produto já foi contado, a app avisa e mostra o total até agora.
3. Diga a quantidade (no modo Voz o microfone liga-se sozinho) ou escreva-a e carregue OK.
4. Guarda, apita, vibra e fica pronta para o produto seguinte.
5. Se a voz se enganar, toque em **Corrigir**: a leitura é retirada e a quantidade é pedida de novo.

Exemplos de voz: "doze", "cento e vinte", "três caixas de doze" (36), "três vezes doze mais cinco" (41), "duas dúzias", "dois vírgula cinco", "cancelar".

## Exportar

Botão ⤓ no topo: **Partilhar CSV** (WhatsApp, e-mail, Drive…), **Descarregar CSV** ou **Copiar texto**.
O número no botão indica as leituras ainda não exportadas. Exporte de vez em quando durante a contagem, como cópia de segurança.

Opções: separador `;` (Excel em português) ou `,`, somar códigos repetidos (uma linha por produto) e linha de cabeçalho.

## Notas

- A voz usa o reconhecimento do Chrome e pode precisar de internet. Sem ela, o teclado funciona sempre.
- As leituras ficam no browser do telemóvel. Limpar os dados do Chrome apaga-as, por isso exporte antes.
- Para publicar uma versão nova, mude `balanco-v1` em `sw.js` (por exemplo para `balanco-v2`).
