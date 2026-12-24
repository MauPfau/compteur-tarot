// Remplace le service worker de l'ancienne app, déjà installé sur certains appareils :
// toute ouverture de l'ancienne adresse mène à la nouvelle, même hors ligne.
// Ne supprimer aucun cache ici : ils sont partagés avec la nouvelle adresse.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(Response.redirect(new URL('/compteur-jeux/', self.location.origin).href, 302));
  }
});
