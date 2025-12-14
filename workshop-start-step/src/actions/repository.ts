// En este repository podrían ir las peticiones a un backend, pero en este ejemplo como no se dispone de uno, se hará uso de un almacenamiento en la memoria del servidor.
// Más sobre el uso de Map() -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map

const likeStore: Map<string, number> = new Map();

export const getLikes = async (slug: string): Promise<number> => {
  return likeStore.get(slug) ?? 0;
};

export const addLike = async (slug: string): Promise<number> => {
  const current = likeStore.get(slug) ?? 0;
  const updated = current + 1;
  likeStore.set(slug, updated);
  return updated;
};
