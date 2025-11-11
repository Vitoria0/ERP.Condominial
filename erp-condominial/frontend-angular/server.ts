import 'zone.js/node';
import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const app = express();
const serverDistFolder = join(process.cwd(), 'dist/erp-condominial-frontend/browser');
const indexHtml = 'index';

// SSR engine
const engine = new CommonEngine();

app.set('view engine', 'html');
app.set('views', serverDistFolder);

app.get('*.*', express.static(serverDistFolder));

app.get('*', async (req, res, next) => {
  try {
    const html = await engine.render({
      bootstrap: (await import('./dist/erp-condominial-frontend/server/main.js')).AppServerModule,
      documentFilePath: join(serverDistFolder, 'index.html'),
      url: req.originalUrl,
      providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl }],
    });
    res.status(200).send(html);
  } catch (e) {
    next(e);
  }
});

const port = process.env['PORT'] || 4001;
app.listen(port, () => {
  console.log(`Angular SSR listening on http://localhost:${port}`);
});


