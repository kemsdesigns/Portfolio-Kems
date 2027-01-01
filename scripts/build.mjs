// Serve the intro and the home screen in the first response. A slow font,
// gallery request, or analytics script must not delay the first splat.
import {build, transform} from 'esbuild'
import {cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'

const read = path => readFileSync(path.split('?')[0], 'utf8')
let html = read('index.html')
const styles = [], entries = []
html = html
  .replace(/<link rel="modulepreload" [^>]*>/g, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, url) => {
    styles.push(read(url))
    return ''
  })
  .replace(/<script type="module" src="([^"]+)"><\/script>/g, (_, url) => {
    entries.push("import './" + url + "'")
    return ''
  })
  .replace('<script src="theme.js"></script>', () => '<script>' + read('theme.js') + '</script>')
  .replace('<script defer src="/_vercel/', '<script async src="/_vercel/')

const css = await transform(styles.join('\n'), {loader: 'css', minifyWhitespace: true})
const js = await build({
  stdin: {contents: entries.join('\n'), resolveDir: process.cwd()},
  bundle: true, format: 'esm', minify: true, write: false,
  external: ['./typewriter.js*']
})
html = html
  .replace('</head>', () => '<style>' + css.code + '</style>\n</head>')
  .replace('</body>', () => '<script type="module">' + js.outputFiles[0].text + '</script>\n</body>')

mkdirSync('dist', {recursive: true})
for (const name of readdirSync('.')) {
  if (name.startsWith('.') || ['dist','scripts','node_modules','index.html','vercel.json'].includes(name)) continue
  cpSync(name, 'dist/' + name, {recursive:true})
}
writeFileSync('dist/index.html', html)
