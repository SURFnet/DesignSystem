import { Directionality } from '@angular/cdk/bidi';
import {
  ChangeDetectionStrategy,
  Component,
  type InputSignal,
  type Signal,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { classes } from '../../../utils/src';
import type { EmblaEventType, EmblaOptionsType, EmblaPluginType } from 'embla-carousel';
import { EmblaCarouselDirective } from 'embla-carousel-angular';
import type { CarouselOrientationName } from '../../../../contract-names.generated';
import { injectMicrocopy } from '../../../../microcopy';

@Component({
  selector: 'hlm-carousel',
  imports: [EmblaCarouselDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'carousel',
    role: 'region',
    '[attr.aria-roledescription]': 'roleDescription()',
    '(keydown)': 'onKeydown($event)',
  },
  template: `
    <div
      emblaCarousel
      class="curve-carousel-viewport"
      [plugins]="plugins()"
      [options]="_emblaOptions()"
      [subscribeToEvents]="['init', 'select', 'reInit']"
      (emblaChange)="onEmblaEvent($event)"
    >
      <ng-content select="[hlmCarouselContent],hlm-carousel-content" />
    </div>
    <ng-content />
  `,
})
export class HlmCarousel {
  protected readonly _emblaCarousel = viewChild.required(EmblaCarouselDirective);
  private readonly _dir = inject(Directionality);

  public readonly orientation = input<CarouselOrientationName>('horizontal');
  /** What a screen reader calls the carousel, instead of "region". */
  public readonly roleDescription = input<string>(injectMicrocopy()['carousel.label'], {
    alias: 'aria-roledescription',
  });
  public readonly options: InputSignal<Omit<EmblaOptionsType, 'axis'> | undefined> =
    input<Omit<EmblaOptionsType, 'axis'>>();
  public readonly plugins: InputSignal<EmblaPluginType[]> = input<EmblaPluginType[]>([]);

  protected readonly _emblaOptions: Signal<EmblaOptionsType> = computed(() => ({
    // Default embla's direction to the ambient layout direction so the carousel scrolls RTL
    // automatically; an explicit `direction` in `options` still wins.
    direction: this._dir.valueSignal(),
    ...this.options(),
    axis: this.orientation() === 'horizontal' ? 'x' : 'y',
  }));

  private readonly _canScrollPrev = signal(false);
  public readonly canScrollPrev = this._canScrollPrev.asReadonly();
  private readonly _canScrollNext = signal(false);
  public readonly canScrollNext = this._canScrollNext.asReadonly();

  private readonly _currentSlide = signal(0);
  public readonly currentSlide = this._currentSlide.asReadonly();
  private readonly _slideCount = signal(0);
  public readonly slideCount = this._slideCount.asReadonly();

  constructor() {
    classes(() => 'curve-carousel');
  }

  protected onEmblaEvent(event: EmblaEventType) {
    const emblaApi = this._emblaCarousel().emblaApi;

    if (!emblaApi) {
      return;
    }

    if (event === 'select' || event === 'init' || event === 'reInit') {
      this._canScrollPrev.set(emblaApi.canScrollPrev());
      this._canScrollNext.set(emblaApi.canScrollNext());

      this._currentSlide.set(emblaApi.selectedScrollSnap());
      this._slideCount.set(emblaApi.scrollSnapList().length);
    }
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this._emblaCarousel().scrollPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this._emblaCarousel().scrollNext();
    }
  }

  scrollPrev() {
    this._emblaCarousel().scrollPrev();
  }

  scrollNext() {
    this._emblaCarousel().scrollNext();
  }
}
