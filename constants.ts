import { Property, SiteSettings, Delivery } from './types';

export const DEFAULT_SETTINGS: SiteSettings = {
  logoUrl: "", // Empty default to show the House Icon fallback instead of the 'YL' avatar
  contactPhone: "(83) 98703-4847",
  whatsapp: "5583987034847",
  email: "", // Removed as requested
  aboutText: "Com anos de experiência no mercado imobiliário, Yuri Lima oferece um atendimento personalizado e transparente. Especialista em encontrar o lar dos seus sonhos ou o investimento perfeito.",
  instagramUrl: "https://www.instagram.com/corretoryurilima?igsh=cHpsN3NwNjhqYXBr",
  facebookUrl: "" // Removed as requested
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Apartamento de Luxo no Catolé',
    price: 450000,
    location: 'Catolé, Campina Grande',
    type: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    area: 110,
    description: 'Lindo apartamento com vista panorâmica, acabamento de alto padrão e varanda gourmet. Próximo ao Partage Shopping e escolas.',
    imageUrl: 'https://picsum.photos/id/10/800/600',
    featured: true,
    createdAt: Date.now()
  },
  {
    id: '2',
    title: 'Casa em Condomínio no Mirante',
    price: 850000,
    location: 'Mirante, Campina Grande',
    type: 'sale',
    bedrooms: 4,
    bathrooms: 4,
    area: 250,
    description: 'Segurança total e lazer completo. Piscina privativa, churrasqueira e amplo jardim em um dos bairros mais nobres da cidade.',
    imageUrl: 'https://picsum.photos/id/15/800/600',
    featured: true,
    createdAt: Date.now() - 100000
  },
  {
    id: '3',
    title: 'Studio Mobiliado Universitário',
    price: 1500,
    location: 'Bodocongó, Campina Grande',
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    area: 40,
    description: 'Excelente para estudantes. Próximo à UEPB e UFCG. Totalmente mobiliado e com internet inclusa.',
    imageUrl: 'https://picsum.photos/id/16/800/600',
    featured: false,
    createdAt: Date.now() - 200000
  }
];

export const MOCK_DELIVERIES: Delivery[] = [
    {
        id: '1',
        title: 'Sonho Realizado',
        clientName: 'Carla e Pedro',
        date: '10/02/2024',
        mediaType: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Foi uma jornada incrível ajudar este casal a encontrar o primeiro apartamento. Felicidades nessa nova etapa!',
        description2: '"O Yuri foi essencial para acharmos o que queríamos. Atendimento nota 1000!"'
    }
];