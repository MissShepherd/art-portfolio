export function listArtMock() {
  return [
    { _id: 'm1', title: 'Sunset Study', tags: ['landscape'], url: '/placeholder/sunset.jpg' },
    { _id: 'm2', title: 'Portrait – Lyra', tags: ['portrait'], url: '/placeholder/lyra.jpg' }
  ];
}
export function createArtMock(item: any) {
  return { insertedId: `mock-${Date.now()}`, ...item };
}
