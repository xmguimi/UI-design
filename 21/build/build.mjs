import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/21';
const NODE = 'C:/Users/Administrator/AppData/Local/Doubao/User Data/Default/.doubao/agent_mode/workspace/.sessions/38459956009240834/agents/m_0cwreRWIUqf/build21';

const esbuild = (await import('file:///' + NODE + '/node_modules/esbuild/lib/main.js')).default;
const sfc = await import('file:///' + NODE + '/node_modules/@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js');

const styles = new Set();

// 原仓库是 Nuxt，很多组件用到 Vue / VueUse 的自动导入，这里按需补 import
const VUE_APIS = [
  'ref', 'computed', 'reactive', 'watch', 'watchEffect', 'onMounted', 'onUnmounted', 'onBeforeMount',
  'onBeforeUnmount', 'onUpdated', 'onActivated', 'onDeactivated', 'onErrorCaptured', 'nextTick',
  'provide', 'inject', 'useSlots', 'useAttrs', 'useId', 'useTemplateRef', 'useModel',
  'toRef', 'toRefs', 'toValue', 'toRaw', 'shallowRef', 'shallowReactive', 'markRaw', 'readonly',
  'isRef', 'unref', 'triggerRef', 'customRef', 'defineAsyncComponent', 'h', 'watchPostEffect',
  'watchSyncEffect', 'defineComponent'
];
const VUEUSE_APIS = [
  'useWindowSize', 'useMouse', 'useMouseInElement', 'useMousePressed', 'useElementSize', 'useElementBounding',
  'useIntersectionObserver', 'useResizeObserver', 'useDebounceFn', 'useThrottleFn', 'useMediaQuery',
  'useScroll', 'useEventListener', 'usePreferredReducedMotion', 'useMounted', 'useFocus', 'useSwipe',
  'useDraggable', 'useIntervalFn', 'useTimeoutFn', 'useCycleList', 'useColorMode'
];

const importedNames = (code) => {
  const set = new Set();
  for (const m of code.matchAll(/import\s+(?:[A-Za-z0-9_$]+\s*,\s*)?\{([^}]*)\}\s*from/g)) {
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/)[0].trim();
      if (name) set.add(name);
    }
  }
  for (const m of code.matchAll(/import\s+([A-Za-z0-9_$]+)\s+from/g)) set.add(m[1]);
  return set;
};

const ensureImports = (code) => {
  const have = importedNames(code);
  const used = (n) => new RegExp('(^|[^\\w$.])' + n + '\\b').test(code);
  const vueNeed = VUE_APIS.filter((n) => !have.has(n) && used(n));
  const vueuseNeed = VUEUSE_APIS.filter((n) => !have.has(n) && used(n));
  let prefix = '';
  if (vueNeed.length) prefix += `import { ${vueNeed.join(', ')} } from 'vue';\n`;
  if (vueuseNeed.length) prefix += `import { ${vueuseNeed.join(', ')} } from '@vueuse/core';\n`;
  return prefix + code;
};

const withExt = (base) => {
  for (const ext of ['.ts', '.tsx', '.js', '/index.ts', '/index.js', '.vue']) {
    if (fs.existsSync(base + ext)) return base + ext;
  }
  return base;
};

const vuePlugin = {
  name: 'vue-sfc',
  setup(build) {
    build.onLoad({ filter: /\.vue$/ }, (args) => {
      const source = fs.readFileSync(args.path, 'utf8');
      const { descriptor, errors } = sfc.parse(source, { filename: args.path });
      if (errors.length) throw new Error(errors[0].message + ' in ' + args.path);
      const id = 'v' + Buffer.from(args.path).toString('hex').slice(-8);
      let code = '';
      if (descriptor.script || descriptor.scriptSetup) {
        const res = sfc.compileScript(descriptor, {
          id,
          inlineTemplate: !!descriptor.template,
          templateOptions: { compilerOptions: { expressionPlugins: ['typescript'] } }
        });
        code = res.content;
      } else if (descriptor.template) {
        const t = sfc.compileTemplate({ source: descriptor.template.content, filename: args.path, id });
        code = t.code + '\nexport default { render };';
      }
      for (const s of descriptor.styles || []) {
        if (!s.content) continue;
        styles.add(
          s.content
            .replace(/\[data-v-[a-z0-9]+\]/g, '')
            .replace(/:deep\(([^()]*)\)/g, ' $1')
            .replace(/::v-deep\s*/g, ' ')
        );
      }
      return { contents: ensureImports(code), loader: 'ts', resolveDir: path.dirname(args.path) };
    });
    build.onResolve({ filter: /^(~|@)\// }, (args) => {
      let p = args.path.slice(2);
      p = p.replace(/^components\/content\/inspira\//, 'components/inspira/');
      return { path: withExt(path.join(ROOT, p)) };
    });
  }
};

await esbuild.build({
  entryPoints: [path.join(ROOT, 'build/entry.ts')],
  outfile: path.join(ROOT, 'dist/app.js'),
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  loader: { '.ts': 'ts', '.tsx': 'tsx', '.js': 'jsx' },
  define: { 'process.env.NODE_ENV': '"production"', __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false' },
  minify: true,
  logLevel: 'silent',
  nodePaths: [path.join(NODE, 'node_modules')],
  plugins: [vuePlugin]
});

const css = [...styles].join('\n\n');
fs.writeFileSync(path.join(ROOT, 'build/sfc.css'), css, 'utf8');
console.log('bundled ' + Math.round(fs.statSync(path.join(ROOT, 'dist/app.js')).size / 1024) + 'KB, sfc styles ' + Math.round(css.length / 1024) + 'KB');
