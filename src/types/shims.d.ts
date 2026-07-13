
declare module 'react/jsx-runtime' {
  export function jsx(type: any, props?: any, key?: any): any;
  export function jsxs(type: any, props?: any, key?: any): any;
  export function Fragment(props: any): any;
}


declare module 'react-dom/client' {
  export interface Root {
    render(children: any): void;
  }

  export function createRoot(container: Element | DocumentFragment): Root;
}

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare namespace React {
  type Key = string | number;
  interface Attributes {
    key?: Key;
  }
}
