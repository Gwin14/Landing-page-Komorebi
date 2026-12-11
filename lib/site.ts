/** Replace this single path with the official screenshot when supplied. */
export const PHONE_SCREEN: string | null = null;
export const SITE_NAME = "Komorebi";
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/2ABrwBp3";
export const TESTFLIGHT_APP_URL = "https://apps.apple.com/app/testflight/id899247664";
export const SITE_TITLE = "Komorebi — Câmera manual com RAW e LUTs";
export const SITE_DESCRIPTION =
  "Uma câmera para iOS e Android feita para fotografar com intenção: controles manuais, RAW/ProRAW, Live Photo e 18 LUTs incluídos.";
export type LutCollection = "komorebi" | "standard";
export const lutCollections: { id: LutCollection; name: string }[] = [
  { id: "komorebi", name: "Visuais Komorebi" },
  { id: "standard", name: "Padrão" },
];
export const originalFilter = {
  id: "original",
  name: "Original",
  color: "#a1a99a",
  description: "A luz, como ela é.",
};
/** Names of the Komorebi flavors are not translated; Padrão names follow the app. */
export const filters: {
  id: string;
  name: string;
  color: string;
  description: string;
  collection: LutCollection;
  translateName?: boolean;
}[] = [
  { id: "guarana", name: "Guaraná", color: "#d69b47", description: "Um novo olhar sobre a mesma luz.", collection: "komorebi" },
  { id: "maracuja", name: "Maracujá", color: "#dfc348", description: "Cor que dá vontade de explorar.", collection: "komorebi" },
  { id: "mirtilo", name: "Mirtilo", color: "#9a98c8", description: "Outra atmosfera. A mesma história.", collection: "komorebi" },
  { id: "pitaia", name: "Pitaia", color: "#d27898", description: "Uma assinatura para o seu olhar.", collection: "komorebi" },
  { id: "damasco", name: "Damasco", color: "#c98d69", description: "Detalhes que mudam a sensação.", collection: "komorebi" },
  { id: "ameixa", name: "Ameixa", color: "#a57696", description: "Explore uma nova interpretação.", collection: "komorebi" },
  { id: "banana", name: "Banana", color: "#d1bd6d", description: "Encontre as cores da sua fotografia.", collection: "komorebi" },
  { id: "limao", name: "Limão", color: "#b5d94a", description: "Um frescor que acorda a cena.", collection: "komorebi" },
  { id: "laranja", name: "Laranja", color: "#ff9233", description: "O calor que fica depois do sol.", collection: "komorebi" },
  { id: "amora", name: "Amora", color: "#a34a78", description: "Tons profundos para guardar o momento.", collection: "komorebi" },
  { id: "natural", name: "Natural", color: "#c9b48f", description: "Contraste e cor na medida, fiéis à cena.", collection: "standard", translateName: true },
  { id: "vivido", name: "Vívido", color: "#71b3e2", description: "Mais contraste e cores mais vivas.", collection: "standard", translateName: true },
  { id: "dourado", name: "Dourado", color: "#c9a66b", description: "Luz quente e dourada, com contraste suave.", collection: "standard", translateName: true },
  { id: "brisa", name: "Brisa", color: "#7facd4", description: "Tons frios e leves, com sombras azuladas.", collection: "standard", translateName: true },
  { id: "matte", name: "Matte", color: "#85a0b7", description: "Pretos suaves e cores contidas, como em papel fosco.", collection: "standard", translateName: true },
  { id: "cinematico", name: "Cinemático", color: "#4f7f86", description: "Sombras frias e altas luzes quentes.", collection: "standard", translateName: true },
  { id: "pb", name: "P&B", color: "#8a8a8a", description: "Preto e branco equilibrado, com contraste moderado.", collection: "standard", translateName: true },
  { id: "noir", name: "Noir", color: "#5a5a5a", description: "Preto e branco de alto contraste e sombras profundas.", collection: "standard", translateName: true },
];
