export const RESTAURANT = {
  name: 'A Nordestina',
  fullName: 'A Nordestina Restaurante e Cachaçaria',
  slogan: 'O melhor da culinária nordestina',
  address: {
    street: 'Av. Fusanobu Yokota, 31',
    district: 'Jardim Terras do Sul',
    city: 'São José dos Campos - SP',
    zip: 'CEP: 12236-075',
  },
  phone: '(12) 98115-0400',
  phoneDigits: '12981150400',
  instagram: '@anordestinarestaurante',
  instagramUrl: 'https://instagram.com/anordestinarestaurante',
  whatsappUrl: 'https://wa.me/5512981150400',
  mapsUrl: 'https://maps.google.com/?q=Av.+Fusanobu+Yokota,+31,+Jardim+Terras+do+Sul,+São+José+dos+Campos+-+SP',
  rating: '5.0',
  priceRange: 'R$20–60 por pessoa',
};

export const HOURS = [
  { day: 'Segunda', hours: 'Fechado', closed: true },
  { day: 'Terça', hours: '11:00 às 23:00' },
  { day: 'Quarta', hours: '11:00 às 23:00' },
  { day: 'Quinta', hours: '11:00 às 23:00' },
  { day: 'Sexta', hours: '11:00 às 23:00' },
  { day: 'Sábado', hours: '11:00 às 23:00' },
  { day: 'Domingo', hours: '11:00 às 18:00' },
];

export const SPECIALTIES = [
  'Restaurante Nordestino',
  'Comida Brasileira',
  'Cachaçaria',
  'Almoço',
  'Jantar',
  'Eventos',
  'Confraternizações',
  'Comida Caseira',
];

export const MENU = [
  {
    name: 'Carne de Sol na Brasa',
    description: 'Carne de sol selecionada grelhada na brasa, acompanhada de macaxeira frita, manteiga de garrafa e farofa temperada.',
    price: 'R$ 48',
    tag: 'Mais vendido',
    image: 'https://images.pexels.com/photos/7234545/pexels-photo-7234545.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
  {
    name: 'Baião de Dois',
    description: 'Arroz cozido no caldo do feijão-de-corda com queijo coalho, bacon e temperos nordestinos. Servido com carne seca desfiada.',
    price: 'R$ 42',
    tag: 'Especial da Casa',
    image: 'https://images.pexels.com/photos/5848474/pexels-photo-5848474.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
  {
    name: 'Moqueca Mista',
    description: 'Peixes e frutos do mar cozidos no leite de coco, azeite de dendê e pimentões. Servida na panela de barro com pirão e arroz branco.',
    price: 'R$ 56',
    tag: 'Especial da Casa',
    image: 'https://images.pexels.com/photos/8697594/pexels-photo-8697594.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
  {
    name: 'Tilápia na Brasa',
    description: 'Tilápia fresca grelhada com molho de manteiga e ervas, acompanhada de farofa de dendê, banana da terra e arroz de coco.',
    price: 'R$ 52',
    tag: 'Novo',
    image: 'https://images.pexels.com/photos/8697490/pexels-photo-8697490.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
  {
    name: 'Feijoada Nordestina',
    description: 'Feijão preto cozido lentamente com carnes salgadas e defumadas, servida com couro, laranja, farofa e arroz branco.',
    price: 'R$ 38',
    tag: 'Mais vendido',
    image: 'https://images.pexels.com/photos/8697482/pexels-photo-8697482.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
  {
    name: 'Cachaça Artesanal',
    description: 'Seleção de cachaças artesanais envelhecidas em barris de carvalho e amburana. Degustação servida com queijo coalho e rapadura.',
    price: 'R$ 35',
    tag: 'Especial da Casa',
    image: 'https://images.pexels.com/photos/12832198/pexels-photo-12832198.jpeg?auto=compress&cs=tinysrgb&w=1260',
  },
];

export const REVIEWS = [
  {
    name: 'Carlos Mendes',
    initials: 'CM',
    rating: 5,
    text: 'Ótimo atendimento, comida preparada com muito capricho e saborosa. Ambiente que faz a gente sentir em casa.',
    date: 'Há 2 semanas',
  },
  {
    name: 'Juliana Rocha',
    initials: 'JR',
    rating: 5,
    text: 'Comidinhas gostosas e cervejas com preços justos. Voltarei com certeza, recomendo a todos!',
    date: 'Há 1 mês',
  },
  {
    name: 'Roberto Silva',
    initials: 'RS',
    rating: 5,
    text: 'Ambiente aconchegante e acolhedor. A carne de sol é a melhor que já comi fora do Nordeste. Atendimento impecável.',
    date: 'Há 3 semanas',
  },
  {
    name: 'Fernanda Lima',
    initials: 'FL',
    rating: 5,
    text: 'Lugar maravilhoso para reunir a família. Comida farta, saborosa e feita com capricho. A cachaçaria é um diferencial.',
    date: 'Há 2 meses',
  },
];

export const GALLERY = [
  { src: 'https://images.pexels.com/photos/2604993/pexels-photo-2604993.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Prato nordestino', span: 'lg' },
  { src: 'https://images.pexels.com/photos/1410236/pexels-photo-1410236.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Mesa farta', span: 'sm' },
  { src: 'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Comida brasileira', span: 'sm' },
  { src: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Jantar elegante', span: 'lg' },
  { src: 'https://images.pexels.com/photos/675954/pexels-photo-675954.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Cachaçaria', span: 'sm' },
  { src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Prato servido', span: 'sm' },
  { src: 'https://images.pexels.com/photos/958547/pexels-photo-958547.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Comida caseira', span: 'lg' },
  { src: 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Ambiente', span: 'sm' },
];

export const EVENTS = [
  {
    icon: 'Cake',
    title: 'Aniversários',
    description: 'Comemore seu aniversário em um ambiente acolhedor, com comida farta e atendimento exclusivo para você e seus convidados.',
  },
  {
    icon: 'PartyPopper',
    title: 'Confraternizações',
    description: 'Reúna amigos e colegas para celebrar momentos especiais com os melhores sabores da culinária nordestina.',
  },
  {
    icon: 'Briefcase',
    title: 'Eventos Corporativos',
    description: 'Espaço ideal para encontros de empresa, almoços de equipe e celebrações profissionais com estrutura completa.',
  },
  {
    icon: 'Users',
    title: 'Famílias',
    description: 'Um lugar feito para a família, onde todos se sentem em casa e saem com o coração cheio e o paladar feliz.',
  },
];
