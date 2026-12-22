/* Builds dist/index.html: one self-contained file (fonts, engine, app). */
const fs = require('fs'), path = require('path');
const R = (p) => fs.readFileSync(path.join(__dirname, p), 'utf8');
const fontDir = path.join(__dirname, 'fonts');
const FONTS = [['Mukta', 'mukta-latin-400-normal.woff2', 400], ['Mukta', 'mukta-latin-500-normal.woff2', 500], ['Mukta', 'mukta-latin-600-normal.woff2', 600], ['Mukta', 'mukta-latin-700-normal.woff2', 700],
  ['Eczar', 'eczar-latin-500-normal.woff2', 500], ['Eczar', 'eczar-latin-600-normal.woff2', 600], ['Fraunces', 'fraunces-latin-500-normal.woff2', 500], ['Inter', 'inter-latin-400-normal.woff2', 400], ['Inter', 'inter-latin-500-normal.woff2', 500], ['Inter', 'inter-latin-600-normal.woff2', 600], ['Inter', 'inter-latin-700-normal.woff2', 700], ['JBM', 'jetbrains-mono-latin-500-normal.woff2', 500], ['JBM', 'jetbrains-mono-latin-600-normal.woff2', 600]];
const fonts = FONTS.map(([fam, file, w]) => `@font-face{font-family:${fam};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, file)).toString('base64')}) format('woff2');font-weight:${w};font-display:swap}`).join('\n');
const js = [
  'vendor/astronomy.browser.min.js', 'src/core.js', 'src/jyotish.js', 'src/knowledge.js', 'src/analysis.js', 'src/plain.js', 'src/simple.js', 'src/story.js', 'src/evidence.js', 'src/kanalysis.js', 'src/narrative.js', 'src/medical.js', 'src/shadbala.js', 'src/medastro.js', 'src/medcase.js', 'src/disease.js', 'src/kp4.js', 'src/remedy9.js', 'src/consult.js', 'src/alerts.js', 'src/numerology.js', 'src/book.js', 'src/judge.js',
  'ui/charts.js', 'ui/cities.js', 'ui/app-core.js', 'ui/app-kundli.js', 'ui/app-today.js', 'ui/app-myday.js', 'ui/app-ask.js', 'ui/app-v2.js', 'ui/app-outcome.js', 'ui/app-reports.js', 'ui/app-milan.js', 'ui/app-remind.js', 'ui/app-extra.js', 'ui/app-medical.js', 'ui/app-medical2.js', 'ui/app-medstory.js', 'ui/app-joint.js', 'ui/app-notebook.js', 'ui/app-book.js', 'ui/app-judge.js', 'ui/app-v4.js', 'ui/app-alerts.js', 'ui/app-num.js', 'ui/app-v5.js', 'ui/app-log.js', 'ui/app-more.js', 'ui/app-lite.js', 'ui/app-consult.js', 'ui/app-guide.js', 'ui/app-astro.js', 'ui/app-learn.js', 'ui/app-learn2.js', 'ui/app-kpcourse.js', 'ui/app-fourstep.js', 'ui/app-kpask.js', 'ui/app-self.js', 'ui/app-life.js', 'ui/app-life2.js', 'ui/app-look.js', 'ui/app-v9.js', 'ui/app-v10.js'
].map((f) => '/* ' + f + ' */\n' + R(f)).join('\n;\n');
/* refuse to build if any script has a syntax error: one bad file blanks the whole app */
try { new Function(js); } catch (e) { console.error('SYNTAX ERROR, build stopped:', e.message); process.exit(1); }
let html = R('ui/index.tpl.html');
html = html.replace('/*FONTS*/', () => fonts).replace('/*CSS*/', () => R('ui/style.css')).replace('/*JS*/', () => js.replace(/<\/script/gi, '<\\/script'));
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist/index.html'), html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB');
