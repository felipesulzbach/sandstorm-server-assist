# Guia de utilização

[English](../GUIDE.md) · **Português** · [Español](../es-ES/GUIDE.md) · [Français](../fr-FR/GUIDE.md) · [Русский](../ru/GUIDE.md) · [Українська](../uk/GUIDE.md)

> Tradução do [guia em inglês](../GUIDE.md). Se houver diferenças, vale a versão em inglês.

Este guia leva-o do zero até um servidor de Insurgency: Sandstorm com mods a correr. Cada ecrã da app também tem
dicas curtas e guias "Como obter?".

## 1. Instalar a app

1. Transfira o instalador (`…-windows-setup.exe`) na
   [página de versões](https://github.com/felipesulzbach/sandstorm-server-assist/releases/latest).
2. Execute-o. Instala para o seu utilizador do Windows e não pede administrador. Se o SmartScreen avisar, clique em
   **Mais informações** › **Executar mesmo assim**.
3. Abra a app, escolha o idioma e aceite os termos de utilização e o aviso de privacidade (**Aceitar e continuar**).

A app procura versões novas sozinha e só instala atualizações assinadas pelo projeto.

A barra no topo da janela mostra sempre a versão da app e a data de lançamento; clique nela para abrir
**Sobre**, onde **Ligações úteis** tem também a página oficial do jogo, as lojas Steam e Epic e o mod.io.

## 2. Instalar o servidor

![Ecrã de instalação](../images/install.png)

1. Abra **Instalação** e escolha a **Pasta do servidor**. Precisa de cerca de 25 GB livres, mais os mods. Evite
   pastas do sistema, como `C:\Program Files`.
2. Clique em **Transferir SteamCMD**. A app verifica a assinatura digital da Valve antes de o executar. Depois de transferido, o botão passa a **Verificar SteamCMD**: o SteamCMD atualiza-se sozinho sempre que a app o usa.
3. Clique em **Instalar servidor** e acompanhe o progresso. Mais tarde, **Procurar atualizações** atualiza-o e
   **Verificar ficheiros** repara uma instalação estragada.

**Já tem um servidor?** Escolha a pasta dele. A app lê as definições usadas da última vez (do registo e dos
ficheiros de configuração) e preenche os campos. Quando um valor da app é diferente do servidor, pergunta qual
manter.

**Vai recomeçar?** Se moveu ou apagou a pasta do servidor, ou escolheu uma nova, a app oferece **Começar do
zero** para limpar as definições do servidor anterior (escolhe se as palavras-passe também saem).

Quando sai uma versão nova do servidor dedicado, aparece um aviso no topo da janela, ao lado do **?**. Clique
nele para abrir **Instalação**, pare os servidores e clique em **Procurar atualizações**. A app pergunta à Steam
ao abrir e a cada 6 horas.

## 3. Configurar o servidor

![Definições do servidor](../images/server-settings.png)

Abra **Servidor**. Os separadores são:

- **Geral:** nome do servidor, máximo de jogadores e portas.
- **Mapas:** mapa inicial, mapa do mod (o mapa que o servidor abre depois de carregar os mods), rotação de mapas, dia
  ou noite e mutators (a app encontra os mutators dos mods instalados).
  Se o servidor recusar um mutator, o Painel e esta lista dizem qual.
  Um mod de mutator que o servidor ainda não pode usar aparece abaixo dos mutators dos mods com o motivo:
  subscrito com a sua conta de jogador (o servidor só carrega os mods da própria conta do mod.io) ou ainda não
  transferido.
  Mutators do jogo que mudam o mesmo ajuste (como All You Can Eat e Strapped, ambos nos pontos de
  abastecimento iniciais) anulam-se, por isso enquanto um estiver marcado os outros ficam desligados.
  A rotação de mapas aparece por mapa: **Adicionar mapa** escolhe um mapa do jogo ou de um mod e os
  cenários dele, cada mapa tem botões para adicionar um cenário, subir, descer e tirar, e cada cenário
  é de dia ou de noite (marque os dois para jogar o mapa de dia e depois de noite). O ficheiro
  MapCycle.txt continua com um cenário por linha; **Editar como texto**
  continua lá para o resto.
  Um servidor novo começa com a rotação padrão dos mapas do jogo, no modo do mapa inicial; **Usar a rotação
  padrão** volta a preenchê-la a qualquer momento. Só aparecem os mods da conta do mod.io do servidor.
- **Regras do jogo:** bots e dificuldade, tempos, fogo amigo, chat e voz, votações, cada modo de jogo e as opções de alguns mutators. Deixe desligado para
  manter os ficheiros como estão.
  Se o servidor já define regras, a aba oferece **Usar as regras do servidor**.
- **Administradores:** o SteamID64 de cada administrador (o guia mostra como o encontrar).
- **Palavras-passe e tokens:** senha de entrada, senha RCON, token de servidor de jogo da Steam (GSLT) e token do
  GameStats. Ficam num cofre cifrado pelo Windows, nunca nos ficheiros do servidor.
- **Rede:** portas, o IP que os jogadores usam, a regra da firewall e o diagnóstico de portas (secção 5).
- **Mensagens:** mensagem do dia (ecrã de carregamento) e mensagens no chat quando um jogador entra ou sai.
- **Automação:** mensagens programadas, reinício diário, reinício depois de uma falha e avisos no Discord.

Em **Regras do jogo**, cada regra mostra o nome e, entre parênteses, a chave no Game.ini ou no Engine.ini (por
exemplo `AIDifficulty`); a caixa de pesquisa encontra a regra por qualquer um dos dois. A lista de mutators também
tem pesquisa. Na rotação, cada mapa começa recolhido: clique no nome para ver os modos de jogo, ou em **Expandir
todos**.

Clique em **Guardar** depois de mudar um separador. Trocar de separador mantém as alterações. Enquanto houver algo
por guardar, uma barra no fundo da página mantém **Guardar** e **Desfazer** à vista, e sair da página, escolher
outro servidor ou fechar a app pergunta antes: **Continuar a editar**, **Sair sem guardar** ou **Guardar e sair**.

## 4. Adicionar mods

![Ecrã de mods](../images/mods.png)

O servidor transfere os mods subscritos pela conta do mod.io dele.

1. Abra **Mods**. Use uma conta do mod.io só para o servidor, não a sua pessoal. Escreva o e-mail dela e clique em
   **Enviar código por e-mail**. A app usa a chave do mod.io do próprio jogo, lida do servidor instalado; não precisa
   de uma chave sua.
2. Escreva o código de 5 caracteres e clique em **Autorizar**. O servidor é autorizado uma vez; a app volta sozinha
   ao modo normal.
3. Subscreva mods no [site do mod.io](https://mod.io/g/insurgencysandstorm) com essa conta. A lista mostra cada mod e
   o download dele quando o servidor inicia.
   Os mods ainda não transferidos aparecem acima da lista: **Transferir agora** arranca o servidor (ou reinicia-o,
   depois de perguntar) para os transferir.
   Subscreveu mais mods depois? Clique em **Procurar mods novos**: a app lê as subscrições de novo e os mods novos
   são transferidos logo (o servidor arranca, ou reinicia depois de confirmar). Dá para procurar uma vez a cada 30
   segundos.

Para começar num mapa de mod, escolha-o em **Servidor › Mapas** (**Nome do mapa do mod** e
**Cenário do mapa do mod**).

Um mod parece danificado ou quer uma cópia nova? Clique no caixote ao lado dele. **Apagar e transferir de novo**
para e arranca o servidor por si; **Só apagar** (servidor parado) deixa a transferência para o próximo arranque.

## 5. Abrir as portas

Os jogadores na internet chegam ao servidor por duas portas **UDP**: a **porta de jogo** e a **porta de consulta**
(mostradas em **Servidor › Rede**).

1. Na página do router, reencaminhe as duas portas (UDP) para este PC. Se joga por um programa de VPN, salte este
   passo e partilhe o endereço da VPN.
2. Em **Servidor › Rede**, clique em **Criar a regra da firewall**. O Windows pede a confirmação de administrador.
3. **Nunca reencaminhe a porta RCON.** Tem de ficar fechada para a internet.

![Diagnóstico de portas](../images/port-check.png)

Depois clique em **Diagnosticar portas**, de preferência com o servidor ligado. A app verifica a partir deste PC:

- se o servidor responde na porta de consulta;
- as regras da Firewall do Windows;
- os reencaminhamentos do router (se o router permitir UPnP);
- o seu IP público e se o fornecedor usa CGNAT (nesse caso o reencaminhamento de portas não funciona);
- se o servidor responde pelo seu IP público e se a Steam o lista.

### Testar com um amigo

Um PC não consegue provar que as próprias portas estão abertas para a internet. Com o servidor ligado, peça a um
amigo noutra rede que:

1. Abra a Steam › **Ver** › **Servidores de jogo** › **Favoritos**.
2. Clique em **Adicionar servidor** (+), escreva `seu-IP-público:porta-de-consulta` e clique em
   **Procurar jogos neste endereço**.
3. Se o servidor aparecer com o nome e o mapa, as portas estão abertas.

Dicas: não teste a partir de um PC da sua rede (a maioria dos routers bloqueia); os dados móveis contam como outra
rede; sites que "testam portas" normalmente testam só TCP, e o jogo usa UDP.

## 6. Iniciar o servidor

![Painel](../images/dashboard.png)

1. Abra o **Painel** e clique em **Iniciar servidor**.
2. Acompanhe as fases: processo iniciado, mod.io ligado, mods ativados, mapa carregado, pronto para jogar.
3. Partilhe com os jogadores o comando de entrada mostrado no Painel.

O servidor do jogo continua a correr se fechar a app. Quando abrir a app de novo, ela encontra o servidor e
acompanha-o.

Com o servidor ligado pode **trocar o mapa**, abrir o **painel de jogadores** (expulsar, banir, mensagem para todos)
e ler os **Registos** (a gaveta em baixo; senhas e tokens ficam mascarados).

### Vários servidores

Pode correr mais do que um servidor no mesmo PC, a partir da mesma instalação do servidor.

1. Em **Servidor**, clique em **Servidor novo** (marque **Copiar o servidor atual** para partir das configurações
   dele). O servidor novo recebe portas livres e ficheiros de configuração e registos próprios.
2. O seletor no topo escolhe o servidor que o Painel, o Servidor, os Mods e os Registos mostram. Pode trocar com
   servidores a correr.
3. A lista **Servidores** do Painel inicia e para cada um. Marque vários (ou **Selecionar todos**) e clique em
   **Iniciar servidores**, **Parar servidores** ou **Reiniciar servidores** para agir em todos de uma vez.

Cada servidor tem as suas palavras-passe, o seu token GSLT (a Steam aceita um token num servidor de cada vez) e o seu
webhook do Discord. A conta do mod.io e os mods descarregados são partilhados: um servidor com mods espera enquanto
outro está a arrancar ou a carregar os mods. Abra também as portas novas no router (secção 5).

## 7. Cópia de segurança

Abra **Cópia de segurança** para criar um ficheiro, protegido por palavra-passe, com as definições, os segredos e os
ficheiros de configuração do servidor. Use-o para levar o servidor para outro PC: lá, **Abrir cópia**, escreva a
palavra-passe e escolha a pasta do servidor. Sem a palavra-passe a cópia não abre.

## 8. Problemas e feedback

- Cada erro conhecido mostra **o que aconteceu**, a **possível causa** e **como resolver**.
- Abra a gaveta **Registos** para ver o que o servidor está a fazer.
- **Mods › Mods com problemas** mostra mods que trazem os mesmos ficheiros do jogo em versões diferentes e encontra
  o mod de uma mensagem de erro: cole o erro que um jogador recebeu (por exemplo "Serial size mismatch") e a app
  indica o mod.

![Feedback](../images/feedback.png)

Para relatar um problema ou sugerir uma melhoria, abra **Feedback**:

1. Escolha **Relatar um problema** ou **Sugerir uma melhoria**.
2. Escreva um título (obrigatório). A descrição é opcional; mantenha **Incluir o registo da app** marcado e junte
   uma captura de ecrã se quiser (até 5 MB).
3. Clique em **Preparar e abrir o GitHub**. A app guarda um `.zip` no PC e abre o formulário do GitHub já preenchido.
4. Arraste o `.zip` para o formulário e clique em **Create**. É preciso uma conta gratuita no GitHub.

A app não envia nada sozinha. No registo, senhas, tokens, endereços IP e SteamIDs ficam mascarados.
