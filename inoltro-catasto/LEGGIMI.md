# Inoltro DOMUS per il catasto

Serve perché il servizio dell'Agenzia delle Entrate non lascia leggere foglio e particelle a una pagina web.
È un Cloudflare Worker gratuito (fino a 100.000 richieste al giorno) che interroga solo quel servizio.

1. Crea un account su https://dash.cloudflare.com (gratuito).
2. Workers & Pages > Create > Create Worker > nome `domus-catasto` > Deploy.
3. Edit code: sostituisci tutto con `worker.js` di questa cartella > Deploy.
4. Copia l'indirizzo del worker (es. `https://domus-catasto.<nome>.workers.dev/`) e scrivilo in
   `CATASTO_INOLTRO` in `index.html` (e nella copia del plugin domus-brochure).

Nessuna chiave o password: l'inoltro non ne usa.
