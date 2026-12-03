/* =========================================================================
   build-single.js — junta o site num único ficheiro HTML autónomo.
   CSS e JS embebidos e todas as imagens convertidas em data URI.

   Uso:  node build/build-single.js            -> dist/preview.html
   Requer o Playwright (usado só para redimensionar/recodificar as imagens).
   ========================================================================= */
const fs = require("fs");
const path = require("path");
const { chromium } = require("/opt/node22/lib/node_modules/playwright");

const ROOT = path.join(__dirname, "..");
const R = f => fs.readFileSync(path.join(ROOT, f), "utf8");

/* Afinacao por imagem: caminho no site -> [largura máxima, qualidade].
   Serve so para as que merecem tratamento diferente. Tudo o resto leva o
   valor por omissao. */
const AFINA = {
  "assets/img/perfil.jpg":         [620, 0.82],
  "assets/img/cursor.jpg":         [160, 0.85],
  "assets/img/padel.jpg":          [620, 0.80],
  "assets/img/fibrion-logo.jpg":   [620, 0.78],
  "assets/img/rockin-founder.jpg": [540, 0.72],
};
const OMISSAO = [900, 0.72];

/* A lista das imagens a embeber sai do próprio data.js, não de uma lista
   escrita à mão. Quando se acrescenta uma fotografia ao site, ela entra
   aqui sozinha. Antes não entrava, e as fotos do stand da Fibrion viajaram
   semanas como caminho relativo que no ficheiro único não resolvia. */
function imagensReferidas(dataJs){
  const achadas = new Set();
  // só caminhos em posição de valor, entre aspas: ignora comentários soltos
  const re = /:\s*"(assets\/img\/[^"]+)"/g;
  let m;
  while((m = re.exec(dataJs)) !== null) achadas.add(m[1]);
  return [...achadas].filter(rel => {
    if(fs.existsSync(path.join(ROOT, rel))) return true;
    console.warn("  aviso: " + rel + " é referido no data.js mas não existe no disco");
    return false;
  });
}

(async () => {
  const b = await chromium.launch();
  const page = await b.newPage();

  const alvos = imagensReferidas(R("assets/js/data.js"));
  const uris = {};
  for (const rel of alvos) {
    const [maxW, q] = AFINA[rel] || OMISSAO;
    const src = "data:image/jpeg;base64," + fs.readFileSync(path.join(ROOT, rel)).toString("base64");
    uris[rel] = await page.evaluate(async ([u, maxW, q]) => {
      const img = await new Promise((res, rej) => {
        const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u;
      });
      const s = Math.min(1, maxW / img.naturalWidth);
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * s);
      c.height = Math.round(img.naturalHeight * s);
      const x = c.getContext("2d"); x.imageSmoothingQuality = "high";
      x.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", q);
    }, [src, maxW, q]);
  }
  await b.close();

  let data = R("assets/js/data.js");
  for (const [rel, uri] of Object.entries(uris)) data = data.split('"' + rel + '"').join(JSON.stringify(uri));

  /* Rede de seguranca: se sobrar algum caminho em posicao de valor, o
     ficheiro unico iria mostrar um placeholder em vez da fotografia. Mais
     vale falhar aqui do que descobrir isso numa candidatura enviada. */
  const sobrou = [...data.matchAll(/:\s*"(assets\/img\/[^"]+)"/g)].map(m => m[1]);
  if (sobrou.length) {
    throw new Error("imagens por embeber no ficheiro único: " + sobrou.join(", "));
  }
  // o PDF da tese não viaja no ficheiro único; fica só o link do RCAAP
  data = data.replace(/tesePdf:\s*"[^"]*"/, "tesePdf: null");

  // o CV viaja embebido: o main.js converte-o para blob em execução, porque
  // o Chrome recusa navegação de topo para um data URI
  const cvRel = "assets/docs/cv-goncalo-ribeiro-en.pdf";
  const cvUri = "data:application/pdf;base64,"
    + fs.readFileSync(path.join(ROOT, cvRel)).toString("base64");
  data = data.split('"' + cvRel + '"').join(JSON.stringify(cvUri));

  const picker = "";  // já não há versões por empresa a alternar


  const html = R("index.html");
  const head = html.split("<head>")[1].split("</head>")[0];
  // A meta viewport tem de viajar: sem ela o telemóvel assume 980px de
  // largura de layout e o site responsivo deixa de o ser.
  const keep = head.split("\n")
    .filter(l => /fonts\.googleapis|preconnect|rel="icon"|name="viewport"/.test(l))
    .join("\n");
  // no ficheiro único o título nomeia o preview; o main.js reescreve-o
  // por empresa assim que arranca
  const titulo = "<title>Gonçalo Ribeiro</title>";
  const body = html.split("<body>")[1].split("</body>")[0]
    .replace(/<script src="assets\/js\/[^"]+"><\/script>/g, "")
    .trim();

  const out = [
    titulo,
    keep,
    "<style>\n" + R("assets/css/style.css") + "\n</style>",
    body,
    "<script>\n" + data + "\n<\/script>",
    "<script>\n" + R("assets/js/i18n.js") + "\n<\/script>",
    "<script>\n" + R("assets/js/fundo.js") + "\n<\/script>",
    "<script>\n" + R("assets/js/main.js") + "\n<\/script>",
    picker
  ].join("\n\n");

  fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "dist/preview.html"), out);
  console.log("dist/preview.html", Math.round(out.length / 1024) + "KB"
    + "  (" + alvos.length + " imagens embebidas)");
})();
