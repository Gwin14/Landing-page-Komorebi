import { compatibilitySummary } from "@/lib/feature-matrix";

export const questions = [
  [
    "O que é o Komorebi?",
    "Um app de câmera para quem gosta de fotografar com intenção. Ele combina captura, controles manuais, LUTs e uma galeria integrada, com fotos e preferências armazenadas no dispositivo.",
  ],
  ["Quais aparelhos são compatíveis?", compatibilitySummary],
  [
    "O Komorebi é gratuito?",
    "Sim. Captura, LUTs incluídos, grão, halation, bloom, galeria e projetos não exigem compra. O Komorebi Pro é opcional e libera RAW/ProRAW, HEIF+, controles manuais, Image Stacking, Focus Bracketing, fotos com LUTs importados e profundidade na galeria. Cada recurso Pro tem 5 fotos ou usos grátis, e você escolhe entre assinatura mensal, anual ou compra vitalícia.",
  ],
  [
    "Posso usar meus próprios LUTs?",
    "Sim. Além dos 18 LUTs incluídos, nas coleções Padrão e Visuais Komorebi, você pode importar arquivos .cube em Configurações → LUTs. Os LUTs importados ficam salvos no dispositivo. Importar é livre; fotografar com eles faz parte do Komorebi Pro, com 5 fotos grátis para experimentar.",
  ],
  [
    "Minhas fotos ficam no dispositivo?",
    "Sim. Fotos, preferências, LUTs personalizados e a geração de profundidade ficam no dispositivo. Clima, mapa e EXIF Frame usam serviços externos, e as compras do Komorebi Pro são verificadas pelo RevenueCat. O compartilhamento de uso com PostHog e de diagnósticos com Sentry começa ativado e pode ser desligado no onboarding beta ou em Configurações → Sobre e suporte. Essas integrações não enviam fotos ou localização; gravar GPS nas fotos é opcional.",
  ],
  [
    "Onde posso baixar o app?",
    "O Komorebi está em desenvolvimento ativo. O beta para iPhone está aberto pelo TestFlight: instale o app da Apple e entre pelo convite público na página do beta. No beta, compras do Komorebi Pro usam o ambiente de testes da Apple: não são cobradas e não passam para a versão da App Store.",
  ],
] as const;
