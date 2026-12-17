import { route, contentUpdated } from '../../lib/content.js';
export default {
  layout: 'detail.njk',
  eleventyComputed: {
    permalink: data => data.kind === 'publications' ? false : route(data),
    contentUpdated: data => contentUpdated(data, data.page.inputPath)
  }
};
