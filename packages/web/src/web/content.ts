export const business = {
  name: 'Eliar Refrigeração Ltda.',
  phone: '(19) 98175-8648',
  phoneUrl: 'tel:+5519981758648',
  whatsappUrl: 'https://wa.me/5519981758648',
  google: 'https://www.google.com/maps/search/?api=1&query=Eliar+Refrigera%C3%A7%C3%A3o+Campinas',
  street: 'Rua Maria Bibiana do Carmo, 201',
  district: 'Parque Industrial, Campinas — SP',
  postalCode: '13031-720',
  rating: '5,0',
  count: 79,
};

export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${business.street}, ${business.district}, ${business.postalCode}`)}`;
export const embedMap = `https://maps.google.com/maps?q=${encodeURIComponent(`${business.street}, ${business.district}, ${business.postalCode}`)}&z=16&output=embed`;

export const reviews = [
  'Ótimo atendimento, prestação de serviço confiável.',
  'Serviço top com muita agilidade. Recomendo sempre.',
  'Excelente atendimento, profissional Luciano nota 10.',
];

export type Service = { title: string; description: string; image: string; alt: string };
// PROVISÓRIO: exemplos de estrutura, não publicados. Preencher os quatro slots
// com título, descrição e foto aprovados pela Eliar; manter null até confirmar.
export const serviceSlots: Array<Service | null> = [null, null, null, null];
