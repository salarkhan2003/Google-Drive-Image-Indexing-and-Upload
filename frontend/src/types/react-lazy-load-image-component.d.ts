declare module 'react-lazy-load-image-component' {
  import { ComponentType, ImgHTMLAttributes } from 'react';

  export interface LazyLoadImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt?: string;
    effect?: 'blur' | 'black-and-white' | 'opacity';
    wrapperClassName?: string;
    wrapperProps?: any;
    beforeLoad?: () => void;
    afterLoad?: () => void;
    onError?: (event: Event) => void;
    placeholder?: ComponentType | string;
    threshold?: number;
    visibleByDefault?: boolean;
    delayMethod?: 'debounce' | 'throttle';
    delayTime?: number;
    useIntersectionObserver?: boolean;
    scrollPosition?: { x: number; y: number };
  }

  export const LazyLoadImage: ComponentType<LazyLoadImageProps>;
}

declare module 'react-lazy-load-image-component/src/effects/blur.css' {
  const content: any;
  export default content;
}