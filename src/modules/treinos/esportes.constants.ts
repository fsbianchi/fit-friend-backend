// Esportes que já vêm definidos na plataforma. O usuário apenas escolhe um deles.
// O front-end guarda as imagens e associa pelo "slug".
export const ESPORTES = [
  { slug: 'futebol', nome: 'Futebol' },
  { slug: 'corrida', nome: 'Caminhada/corrida' },
  { slug: 'volei', nome: 'Vôlei' },
  { slug: 'academia', nome: 'Treino academia' },
  { slug: 'basquete', nome: 'Basquete' },
  { slug: 'seu-treino', nome: 'Seu treino' },
];

export const SLUGS_ESPORTES: string[] = ESPORTES.map((esporte) => esporte.slug);