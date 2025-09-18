import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from 'embla-carousel';
import type { HTMLAttributes, Ref, UnwrapRef } from 'vue';

type CarouselApi = Ref<EmblaCarouselType | undefined>;
type CarouselOptions = EmblaOptionsType;
type CarouselPlugin = EmblaPluginType;

export type UnwrapRefCarouselApi = UnwrapRef<CarouselApi>;

export interface CarouselProps {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin[];
  orientation?: 'horizontal' | 'vertical';
}

export interface CarouselEmits {
  (e: 'init-api', payload: UnwrapRefCarouselApi): void;
}

export interface WithClassAsProps {
  class?: HTMLAttributes['class'];
}
