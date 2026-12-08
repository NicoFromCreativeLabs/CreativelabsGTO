import axios from 'axios';
import * as cheerio from 'cheerio';

async function getImages() {
  try {
    const { data } = await axios.get('https://spitaliernicolas.myportfolio.com/work');
    const $ = cheerio.load(data);
    
    const results: any[] = [];
    
    $('a').each((i, el) => {
      const href = $(el).attr('href');
      const img = $(el).find('img');
      const src = img.attr('src') || img.attr('data-src') || img.attr('srcset');
      const title = $(el).find('.project-title').text().trim() || img.attr('alt') || $(el).text().trim();
      
      if (href && src) {
        results.push({ title, href, src });
      }
    });
    
    console.log(JSON.stringify(results, null, 2));
  } catch (error) {
    console.error(error);
  }
}

getImages();
