// install Generate Index by jay Fong to use
// @index('*', (f, _) => `import {default as ${_.pascalCase(f.name)}} from '${f.path}${f.ext}'`)
import {default as CarouselAlignLeft} from './carousel_align_left';
import {default as CarouselWithPage} from './carousel_with_page';
import {default as ParallaxHorizontal} from './parallax-horizontal';
import {default as ProductImagesCarousel} from './carousel_product_detail';
// @endindex

export {
    // @index('*', (f, _) => `${_.pascalCase(f.name)},`)
    CarouselAlignLeft,
    CarouselWithPage,
    ParallaxHorizontal,
    ProductImagesCarousel,
    // @endindex
};
