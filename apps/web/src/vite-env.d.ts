/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare module '*.json' {
  const value: any;
  export default value;
}

declare module 'animejs' {
  interface AnimeInstance {
    pause(): void;
    play(): void;
    restart(): void;
    reverse(): void;
    seek(time: number): void;
    finished: Promise<void>;
    add(params: AnimeParams, offset?: string | number): AnimeInstance;
  }

  interface AnimeParams {
    targets?: any;
    duration?: number;
    delay?: number | ((el: any, i: number, l: number) => number);
    easing?: string;
    elasticity?: number;
    round?: number | boolean;
    complete?: () => void;
    update?: (anim: AnimeInstance) => void;
    begin?: () => void;
    [key: string]: any;
  }

  interface StaggerOptions {
    start?: number;
    from?: 'first' | 'last' | 'center' | number;
    direction?: string;
    easing?: string;
    grid?: [number, number];
    axis?: 'x' | 'y';
  }

  interface AnimeStatic {
    (params: AnimeParams): AnimeInstance;
    stagger(value: number, options?: StaggerOptions): (el: any, i: number) => number;
    timeline(params?: AnimeParams): AnimeInstance;
    remove(targets: any): void;
    getValue(targets: any, prop: string): string;
    path(path: string | SVGPathElement): (prop: string) => { el: SVGPathElement; property: string; totalLength: number };
    setDashoffset(el: SVGPathElement): number;
    bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number;
    speed: number;
    running: AnimeInstance[];
    easings: { [key: string]: (t: number) => number };
  }

  const anime: AnimeStatic;
  export default anime;
}

declare global {
  interface Window {
    SakugaFX?: any;
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    'sakuga-button': any;
    'sakuga-tabs': any;
    'sakuga-progress': any;
    'sakuga-rating': any;
    'sakuga-toast': any;
    'sakuga-gallery': any;
  }
}
