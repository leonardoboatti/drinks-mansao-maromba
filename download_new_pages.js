const fs = require('fs');
const https = require('https');

const pages = [
  { file: 'login.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzJjNGQwZGQ5ZjE4YjRmNTVhNzE2OGQyMDkwMDRjNGZhEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
  { file: 'contato.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2VjNjllMjE4MTA5MTRlNjliZWEwNTFlMjE4MThiZjgwEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
  { file: 'vip.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzc4NDY5MDZlMmYwYzQyMjNhNDc1NTNiM2RiZTRlOWFjEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
  { file: 'mixology.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzcyNGNkMTc5MDZkNTQ3NzhhNDI1MzZmNmUzZGE5YmUyEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
  { file: 'terms.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2RlYTIyMzAwMmQ3ZTRjODg4NjhjOTQxY2Q4YTVlMDYzEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
  { file: 'shipping.html', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzU5MTBiZjY4NTgwNDQ2Nzg4NTY0YTkxM2IwZjhmMzdjEgsSBxDO_PmmhBgYAZIBIwoKcHJvamVjdF9pZBIVQhM4MzYxOTE5MzU0ODY1MjAxMjMz&filename=&opi=96797242' },
];

async function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

(async () => {
  for (const page of pages) {
    console.log(`Downloading ${page.file}...`);
    await download(page.url, page.file);
  }
  console.log('Done downloading.');
  
  // Now we run update_links.js
  require('child_process').execSync('node update_links.js', {stdio: 'inherit'});
})();
