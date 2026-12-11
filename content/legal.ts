import type { LegalSection } from "@/components/legal/LegalPage";

export const privacySections: LegalSection[] = [
  {
    title: "Visão geral",
    paragraphs: [
      "O Komorebi é um aplicativo de câmera desenvolvido por Fábio Santos com foco em captura fotográfica, processamento local de imagens, filtros LUT e preservação de metadados.",
      "O Komorebi não possui contas de usuário, não mantém servidores próprios com dados pessoais, não vende dados, não exibe anúncios e não usa redes de publicidade.",
    ],
  },
  {
    id: "beta",
    title: "Beta para iPhone",
    paragraphs: [
      "O beta do Komorebi para iPhone é distribuído pelo TestFlight, da Apple. O site não coleta e-mails nem outros dados para o beta: o link de convite abre o TestFlight, e a participação segue os termos e a política de privacidade da Apple.",
      "Durante o teste, a Apple pode compartilhar com o desenvolvedor informações sobre sua participação, como modelo do dispositivo, versão do sistema, registros de falhas e o feedback e as capturas de tela que você enviar pelo TestFlight. Essas informações são usadas somente para corrigir e melhorar o app.",
      "A antiga lista de espera do site foi encerrada e não recebe novos cadastros. Os e-mails cadastrados antes do encerramento permanecem na base privada do Notion e só podem ser usados para enviar o convite para o beta, nunca para newsletter, publicidade ou outras mensagens. Eles são mantidos até o envio do convite ou até você solicitar a exclusão pelos canais de contato abaixo.",
    ],
  },
  {
    title: "Dados processados no dispositivo",
    paragraphs: [
      "A maior parte do funcionamento acontece localmente. O app pode criar, ler ou armazenar fotos e arquivos de captura, o álbum Komorebi, metadados EXIF, preferências e LUTs personalizados.",
    ],
    items: [
      "Latitude, longitude e altitude só podem ser gravadas no EXIF quando a permissão estiver concedida e a opção de localização estiver ativada.",
      "Preferências incluem grade, som, formato de imagem, megapixels, idioma, cópia original e configuração da TopBar. Presets e imagens de fundo dos widgets ficam no dispositivo; cópias reduzidas dos fundos, sem metadados da foto original, são compartilhadas com a extensão do iOS, sem sincronização por iCloud.",
      "LUTs personalizados e a geração experimental de profundidade são locais. O modelo de profundidade vem no app, inclusive para Live Photos elegíveis.",
      "Aplicar profundidade na original mantém arquivos de recuperação privados. Desinstalar o app remove esses backups; criar uma cópia preserva a foto de origem na biblioteca.",
      "Autor, direitos autorais, classificação e palavras-chave podem ser gravados nos metadados das imagens. Trabalhos HEIF+ pendentes conservam fontes temporárias no aparelho até conclusão ou descarte.",
      "Uso do Komorebi Pro: quantas fotos ou usos grátis de cada recurso Pro já foram usados. A contagem fica no Keychain do aparelho, não é enviada a servidores e permanece ao reinstalar o app no mesmo aparelho.",
    ],
  },
  {
    title: "Permissões",
    paragraphs: [
      "O app solicita permissões apenas para habilitar suas funções.",
    ],
    items: [
      "Câmera: preview e captura.",
      "Biblioteca de mídia ou Fotos: salvar, mostrar a galeria, ler metadados, classificar, compartilhar, editar profundidade e excluir quando solicitado.",
      "Localização durante o uso: GPS no EXIF e consulta de clima e localidade.",
    ],
  },
  {
    title: "Localização",
    paragraphs: [
      "O app usa localização durante o uso para gravar GPS em novas fotos, quando ativado, e para consultar clima e localidade. Não acessa localização em segundo plano. Desativar a opção não remove coordenadas de fotos já salvas.",
    ],
  },
  {
    title: "Fotos, galeria e metadados",
    paragraphs: [
      "As fotos são salvas na biblioteca de mídia, geralmente no álbum Komorebi. A galeria integrada exibe EXIF e mapa e permite avaliar, compartilhar e excluir fotos individualmente ou em lote. No iOS, fotos elegíveis podem receber profundidade na original ou em uma cópia. Uma edição posterior em outro app pode impedir a reversão automática. O app não faz upload automático das suas fotos.",
    ],
  },
  {
    title: "Serviços de terceiros",
    paragraphs: [
      "O compartilhamento de uso e diagnósticos começa ativado e pode ser desativado no onboarding beta ou em Configurações → Sobre e suporte → Compartilhar uso e diagnósticos. A preferência fica no dispositivo e controla PostHog e Sentry. Ao desligar, novos envios são bloqueados e eventos de uso pendentes são descartados; os serviços não iniciam nas próximas aberturas. Requisições já iniciadas podem terminar e dados já enviados não são apagados.",
      "Esses provedores têm políticas próprias, inclusive para dados técnicos de rede. A retenção dos dados enviados ao Sentry e ao PostHog segue as políticas de cada serviço.",
      "As compras do Komorebi Pro são feitas pela App Store ou pelo Google Play. O RevenueCat verifica recibos, confirma se a assinatura está ativa e restaura compras. Ele recebe um identificador anônimo criado pelo SDK, sem nome ou e-mail, e os dados de compra fornecidos pela loja. Dados de pagamento, como cartão, são tratados apenas pela Apple ou pelo Google. Por ser necessário para liberar o que você comprou, o RevenueCat não depende da opção Compartilhar uso e diagnósticos. Os registros de compra seguem a retenção do RevenueCat e das lojas.",
    ],
    items: [
      "Open-Meteo recebe latitude e longitude aproximadas para dados meteorológicos.",
      "BigDataCloud recebe latitude e longitude aproximadas para geocodificação reversa.",
      "Leaflet, OpenStreetMap e unpkg carregam scripts, estilos e mapas centrados nas coordenadas da foto.",
      "O gerador de EXIF Frame pode receber ou processar a imagem e metadados em WebView.",
      "Notion recebe as informações enviadas voluntariamente no formulário de feedback e guarda os e-mails cadastrados na antiga lista de espera do site.",
      "Quando os diagnósticos estão ativados, Sentry recebe mensagens de erro, rastros de execução, versão do app e informações técnicas do dispositivo e das operações afetadas. O app não configura envio de fotos, RAW, LUTs ou GPS ao Sentry.",
      "RevenueCat recebe um identificador anônimo, recibos e histórico de compras da loja, produtos e preços exibidos, país da loja, versão do app e informações técnicas do dispositivo para processar e verificar compras do Komorebi Pro.",
      "Links externos passam a seguir as políticas do serviço acessado.",
    ],
  },
  {
    title: "Publicidade analytics e venda de dados",
    paragraphs: [
      "O Komorebi não exibe anúncios, não integra redes de publicidade e não vende dados. Com o compartilhamento ativado, PostHog recebe eventos de uso, onboarding, permissões e resultados das capturas, além de um identificador aleatório, versão do app e informações técnicas do dispositivo. O app não envia fotos, RAW, EXIF, GPS, nomes de arquivos ou álbuns, nem conteúdo de LUTs personalizados ao PostHog. Não usa perfis pessoais, gravação de sessões ou captura automática de toques; a geolocalização por IP é desativada na integração.",
    ],
  },
  {
    title: "Segurança e retenção",
    paragraphs: [
      "Os dados locais ficam sujeitos às proteções do dispositivo. Você controla a retenção ao excluir fotos, remover LUTs, revogar permissões ou desinstalar o app. A desinstalação remove os backups privados de profundidade e não remove necessariamente fotos já salvas. A reversão de edições compatíveis exige os backups disponíveis; dados de uso e diagnósticos enviados seguem a retenção do PostHog e do Sentry.",
    ],
  },
  {
    title: "Direitos do usuário",
    items: [
      "Acessar e alterar preferências.",
      "Excluir fotos e metadados associados.",
      "Remover LUTs personalizados.",
      "Revogar permissões.",
      "Não usar serviços externos como mapa, feedback ou EXIF Frame.",
      "Desativar o compartilhamento de uso e diagnósticos; dúvidas ou pedidos sobre dados já enviados podem ser encaminhados pelos canais de contato.",
      "Pedir acesso ou exclusão de registros de compra pelos canais de contato.",
    ],
  },
  {
    title: "Crianças e adolescentes",
    paragraphs: [
      "O app não é direcionado especificamente a crianças e não coleta intencionalmente dados de menores em servidores próprios. Responsáveis devem orientar o uso de câmera, localização, galeria e compartilhamento.",
    ],
  },
  {
    title: "Alterações nesta política",
    paragraphs: [
      "A política pode ser atualizada quando mudarem funções, permissões ou integrações. A data no topo identifica a versão mais recente.",
    ],
  },
  {
    title: "Contato",
    items: [
      "Desenvolvedor: Fábio Santos",
      "Site: fotoessencia.fabiosantos.dev.br",
      "Instagram: @fotoessencia_",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    title: "Aceitação",
    paragraphs: [
      "Ao instalar, acessar ou usar o Komorebi, aplicativo desenvolvido por Fábio Santos, você concorda com estes Termos de Uso. Se não concordar, não utilize o app.",
    ],
  },
  {
    title: "O que é o Komorebi",
    paragraphs: [
      "O Komorebi é um aplicativo de câmera para iOS e Android, com captura fotográfica, controles manuais condicionais, LUTs, efeitos, EXIF e galeria integrada.",
    ],
    items: [
      "RAW ou ProRAW, Live Photo, retrato e Camera Control dependem de iOS e hardware compatível.",
      "Projetos, volume, GPS, clima e EXIF Frame também dependem das condições descritas na documentação.",
      "Profundidade local na galeria é experimental no iOS. Compatibilidade com os controles de Retrato do Fotos depende do arquivo, aparelho e sistema.",
    ],
  },
  {
    title: "Requisitos e limitações",
    items: [
      "iOS 18 ou superior.",
      "Android 8 ou superior.",
      "Câmera necessária para a experiência principal.",
      "Dispositivo físico recomendado; simuladores não reproduzem todos os recursos.",
    ],
  },
  {
    title: "Permissões",
    items: [
      "Câmera para preview e captura.",
      "Fotos para salvar, organizar, ler metadados, avaliar, compartilhar, editar profundidade e excluir quando solicitado.",
      "Localização durante o uso para GPS, clima e localidade.",
    ],
  },
  {
    title: "Uso permitido",
    items: [
      "Capturar, processar e organizar fotos pessoais ou profissionais.",
      "Aplicar LUTs incluídos e importar arquivos .cube devidamente licenciados.",
      "Gerar EXIF Frame e compartilhar imagens.",
    ],
  },
  {
    title: "Uso proibido",
    items: [
      "Violar leis de privacidade, imagem, direitos autorais ou propriedade intelectual.",
      "Fotografar sem autorização quando ela for exigida.",
      "Usar arquivos sem licença.",
      "Explorar falhas, burlar permissões ou prejudicar serviços e dispositivos.",
      "Confundir usuários sobre autoria ou origem de versões modificadas.",
    ],
  },
  {
    title: "Conteúdo do usuário",
    paragraphs: [
      "As fotos continuam sendo suas. Você é responsável por consentimentos, direitos de imagem, licenças, revisão de GPS e cópias de segurança. Arquivos podem ser perdidos por exclusão, falha do dispositivo, permissões ou sistema operacional.",
    ],
  },
  {
    id: "komorebi-pro",
    title: "Komorebi Pro",
    paragraphs: [
      "O Komorebi pode ser usado gratuitamente. O Komorebi Pro é uma compra opcional dentro do app que libera RAW/ProRAW, HEIF+, Image Stacking, Focus Bracketing, controles manuais, LUTs .cube importados e geração de profundidade em fotos da galeria, além de outros recursos indicados no app como Pro.",
    ],
    items: [
      "Uso gratuito: cada recurso Pro pode ser experimentado em até 5 fotos ou usos. A contagem fica no aparelho e não passa para outros dispositivos. Desativar um recurso ou reverter uma edição de profundidade nunca exige compra.",
      "Planos: assinatura mensal, assinatura anual ou compra vitalícia, com pagamento único. Os preços aparecem no app antes da compra, na moeda da sua loja, e podem variar por país e mudar com o tempo.",
      "Pagamento e renovação: a compra é cobrada na sua conta da App Store ou do Google Play ao ser confirmada. Assinaturas renovam automaticamente pelo mesmo período e preço, salvo cancelamento com pelo menos 24 horas de antecedência do fim do período atual.",
      "Teste grátis: quando oferecido, vale para novos assinantes elegíveis do plano indicado. Ao fim do teste, a assinatura é cobrada, salvo cancelamento com pelo menos 24 horas de antecedência. A parte não usada do teste é perdida ao comprar outro plano.",
      "Cancelamento: gerencie ou cancele nos ajustes da sua conta da loja ou em Configurações → Komorebi Pro. O acesso continua até o fim do período pago. Desinstalar o app não cancela a assinatura.",
      "Reembolsos: pagamentos e reembolsos são processados pela Apple ou pelo Google, conforme as políticas de cada loja, sem prejuízo dos direitos garantidos pelo Código de Defesa do Consumidor.",
      "Restaurar compras: compras feitas com a mesma conta da loja podem ser restauradas em outro aparelho. A compra vitalícia vale enquanto o Komorebi for oferecido na loja e fica vinculada a essa conta.",
      "Mudanças: recursos Pro podem ser adicionados, alterados ou removidos em atualizações. Mudanças de preço de assinaturas seguem as regras da loja.",
    ],
  },
  {
    title: "Serviços de terceiros",
    paragraphs: [
      "Open-Meteo, BigDataCloud, Leaflet, OpenStreetMap, unpkg, o gerador de EXIF Frame, Notion, RevenueCat, Sentry, PostHog e links externos têm seus próprios termos e políticas. A equipe Komorebi não controla sua disponibilidade ou práticas.",
    ],
  },
  {
    title: "Propriedade intelectual",
    paragraphs: [
      "Nome, ícones, imagens, textos, identidade visual e materiais autorais pertencem aos respectivos autores. LUTs importados são responsabilidade do usuário.",
    ],
  },
  {
    title: "Isenção de garantias",
    paragraphs: [
      "O Komorebi é fornecido no estado em que se encontra, sem garantia de funcionamento contínuo, compatibilidade universal, precisão, preservação perfeita de arquivos ou disponibilidade de serviços externos.",
    ],
  },
  {
    title: "Limitação de responsabilidade",
    paragraphs: [
      "Na máxima extensão permitida pela lei, a equipe não responde por perda de fotos, exposição acidental de GPS, falhas de hardware ou sistema, serviços de terceiros, uso indevido, danos indiretos ou lucros cessantes.",
    ],
  },
  {
    title: "Atualizações",
    paragraphs: [
      "Atualizações podem adicionar, modificar ou remover recursos, permissões, integrações, textos legais e compatibilidade. O uso continuado indica aceite da versão atualizada.",
    ],
  },
  {
    title: "Encerramento de uso",
    paragraphs: [
      "Você pode parar de usar o app e desinstalá-lo. A desinstalação remove os backups privados de profundidade e pode remover preferências, mas fotos salvas podem permanecer na biblioteca.",
    ],
  },
  {
    title: "Lei aplicável",
    paragraphs: [
      "Estes termos são regidos pelas leis do Brasil, incluindo, quando aplicável, o Marco Civil da Internet, a LGPD e o Código de Defesa do Consumidor.",
    ],
  },
  {
    title: "Contato",
    items: [
      "Desenvolvedor: Fábio Santos",
      "Site: fotoessencia.fabiosantos.dev.br",
      "Instagram: @fotoessencia_",
      "Feedback: Configurações, Dê seu feedback",
    ],
  },
];
