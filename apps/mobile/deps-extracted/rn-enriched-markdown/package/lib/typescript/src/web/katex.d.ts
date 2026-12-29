export interface KaTeXInstance {
    renderToString(expression: string, options?: {
        displayMode?: boolean;
        throwOnError?: boolean;
        trust?: boolean;
        output?: 'html' | 'mathml' | 'htmlAndMathml';
    }): string;
}
/** Notifies `listener` when `registerKaTeX` changes the instance. */
export declare function subscribeKaTeX(listener: () => void): () => void;
/**
 * Hands the library a KaTeX instance for web math rendering.
 *
 * Call it with every web bundler except Metro: the automatic
 * `require('katex')` lookup resolves in some bundlers and modes (Vite's dev
 * server) but not others (webpack 5, Vite 7 production builds). Call it once,
 * ideally at app startup: `registerKaTeX(katex)`. Components already on screen
 * re-render with it.
 */
export declare function registerKaTeX(katex: KaTeXInstance): void;
/** Lazily loads KaTeX. Returns null if not installed. */
export declare function loadKaTeX(): KaTeXInstance | null;
//# sourceMappingURL=katex.d.ts.map