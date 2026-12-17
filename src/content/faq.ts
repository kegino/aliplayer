export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o Aliplayer e como usar o código 98653?",
    a: "O Aliplayer é um aplicativo de reprodução IPTV leve e veloz compatível com Smart TV, TV Box, Fire TV Stick e celulares. Ao informar o código 98653 no atendimento pelo WhatsApp, nossa equipe gera suas credenciais diretas em minutos e libera mais de 35.000 canais ao vivo, filmes e séries em 4K.",
  },
  {
    q: "O Aliplayer funciona sem travamentos em jogos e canais 4K?",
    a: "Sim. O catálogo conectado ao Aliplayer opera com servidores dedicados em compressão H265 (HEVC) e rotas otimizadas para provedores brasileiros. Com internet estável, as partidas de futebol em 60fps e os filmes em 4K rodam de forma contínua, sem buffering nos horários de pico.",
  },
  {
    q: "Em quais aparelhos posso instalar o Aliplayer?",
    a: "Você pode usar o Aliplayer em Smart TVs Samsung (Tizen), LG (webOS), Android TV e Google TV, além de TV Box Android, Amazon Fire TV Stick, celulares Android, iPhone, computadores e receptores MAG. A lista suporta M3U, Xtream Codes, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Consigo fazer um teste grátis do Aliplayer antes de assinar?",
    a: "Sim. Basta clicar em Fazer Teste Grátis e enviar a mensagem no WhatsApp mencionando o código 98653. Liberamos o acesso de avaliação sem pedir cartão de crédito para você testar a grade de canais, filmes, séries e a velocidade no seu aparelho.",
  },
  {
    q: "Quais são os planos do Aliplayer e como ocorre a ativação?",
    a: "Oferecemos quatro planos com o mesmo acervo de 35.000+ canais e VOD: Mensal por R$35, Trimestral por R$100, Semestral por R$170 e Anual por R$300. Após pagar via Pix, cartão ou boleto no link oficial, o login é ativado em cerca de 5 minutos pelo WhatsApp.",
  },
  {
    q: "Se eu tiver dificuldade para configurar, existe suporte humano?",
    a: "Com certeza. Nosso atendimento no WhatsApp funciona todos os dias com especialistas reais que ajudam desde o download do Aliplayer até a inserção do código 98653, organização de favoritos e ajustes de qualidade de vídeo.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet preciso para rodar o Aliplayer em 4K?",
    a: "Recomendamos ao menos 15 Mbps estáveis para canais Full HD e a partir de 30 Mbps para transmissões em 4K com codec H265. Sempre que possível, dê preferência ao cabo Ethernet ou rede Wi-Fi 5 GHz próxima ao roteador.",
  },
  {
    q: "O acesso do Aliplayer pode ser usado em mais de uma tela ao mesmo tempo?",
    a: "Cada assinatura padrão inclui uma conexão simultânea ativa por vez. Se você precisa assistir na sala e no quarto ao mesmo tempo, basta solicitar pontos adicionais no nosso WhatsApp com condição especial.",
  },
  {
    q: "O catálogo inclui filmes dublados, legendados e categoria adulto (+18)?",
    a: "Sim. O acervo conta com lançamentos recentes dublados e legendados, séries completas, programação infantil, esportes ao vivo e seção adulto (+18) protegida por senha de controle parental diretamente no Aliplayer.",
  },
  {
    q: "Como faço para renovar meu plano do Aliplayer sem perder os favoritos?",
    a: "Antes do vencimento, chame nossa equipe no WhatsApp informando seu login. A renovação mantém exatamente o mesmo usuário e lista no Aliplayer, preservando seus canais favoritos e histórico.",
  },
];
