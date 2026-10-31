# Órbita

Um atlas de mundos imaginários. Um observatório pessoal para mudar o ponto de vista, descobrir paisagens e escrever pequenas histórias.

**[Entre no observatório](https://gustapaz.github.io/orbita/)**

![Órbita em funcionamento](docs/observatorio.jpg)

## Explore

- Oito planetas com texturas procedurais próprias, iluminação 3D, anéis e lua ilustrativa.
- Gire a câmera arrastando e alterne entre um planeta e o sistema orbital. Pausa e recentralização explícitas.
- Todos os mundos acessíveis por botões HTML, busca sem acentos e links de fragmento.
- Três expedições narradas, com três paradas cada.
- Comparação entre quaisquer dois mundos, na mesma unidade.
- Fichas de bordo, favoritos, registro dos mundos visitados e exportação TXT do caderno.

## Stack

Three.js + TypeScript + Vite, CSS próprio e HTML semântico. Sem framework de interface. Fontes locais Space Grotesk e IBM Plex Mono. Cena 3D carregada em módulo separado; atlas e conteúdo continuam acessíveis quando WebGL falha.

```sh
npm ci
npm run dev
npm test
npm run check
npm run build
npm run preview
```

Node.js 24. A demonstração usa `/orbita/`; saída estática em `dist/`. GitHub Actions valida e publica no GitHub Pages gratuitamente.

## Universo ficcional e dados locais

Os nomes, os mundos, as paisagens, as medidas e os relatos são inventados. Este atlas não representa o Sistema Solar, exoplanetas reais ou posições astronômicas. Tamanhos, distâncias e velocidades da cena são escolhas artísticas; os números das fichas não definem a escala visual. A lua representa a ideia de satélite, não a quantidade declarada. O sistema orbital é circular e estilizado.

Não há backend, API de aplicação, banco, conta, telemetria, recursos remotos ou chaves. Favoritos, visitas e notas ficam no localStorage deste navegador. O TXT é um relatório legível, não um backup importável. Textos digitados são inseridos como texto, nunca como HTML executável. Limpar os dados do site apaga o caderno local.

## Direção e validação

Um observatório de fundo quase preto, tipografia espaçada, planeta em grande escala e régua inferior de destinos. Sem trilha de jogo, painéis de cards ou narrativa em quadrinhos. [Direção visual](docs/design.md) · [Validação](docs/validacao.md).

O 3D tem custo maior de JavaScript e requer WebGL compatível. Resolução limitada a 1,6×, geometrias reutilizadas e animação suspensa com a aba oculta. Movimento reduzido inicia a rotação pausada. Controles e dados não dependem de canvas. Não há pontuações Lighthouse declaradas.

## Licenças e referências

Código, textos e texturas: MIT, Gustavo Paz. Three.js: MIT; licença preservada em `docs/LICENSE-Three.txt`. Fontes: SIL Open Font License em `docs/`. Nenhuma fotografia, textura ou marca da NASA utilizada. Implementação apoiada na [documentação oficial Three.js](https://threejs.org/docs/). Hospedagem gratuita, sem faturamento ou trial.
