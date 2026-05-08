const fs = require('fs');
const path = require('path');

const dir = './';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const mappings = [
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*SHOP\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="colecao.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*STORY\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="sobre.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*MIXOLOGY\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="mixology.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*VIP\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="vip.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*VIP LOUNGE\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="vip.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*FAQ\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="faq.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*TERMS\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="terms.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*SHIPPING\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="shipping.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*CONTACT\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="contato.html"') },
    { regex: /<a[^>]*href="[^"]*"[^>]*>\s*VER TODOS\s*<\/a>/ig, replace: (match) => match.replace(/href="[^"]*"/i, 'href="colecao.html"') },
    { regex: /<button[^>]*>\s*COMPRAR AGORA\s*<\/button>/ig, replace: (match) => match.replace('<button', `<button onclick="window.location.href='colecao.html'"`) },
    { regex: /<button[^>]*>\s*CONHECER MIX\s*<\/button>/ig, replace: (match) => match.replace('<button', `<button onclick="window.location.href='sobre.html'"`) },
    { regex: /<button[^>]*>\s*ADICIONAR\s*<\/button>/ig, replace: (match) => match.replace('<button', `<button onclick="window.location.href='carrinho.html'"`) },
    { regex: /<button[^>]*>\s*person\s*<\/button>/ig, replace: (match) => match.replace('<button', `<button onclick="window.location.href='login.html'"`) },
    { regex: /<button[^>]*>\s*shopping_cart\s*<\/button>/ig, replace: (match) => match.replace('<button', `<button onclick="window.location.href='carrinho.html'"`) },
];

for (const file of files) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Header logo
    content = content.replace(/<div class="font-headline-md text-headline-md tracking-tighter uppercase text-primary dark:text-primary">\s*GORO DA MANSÃO\s*<\/div>/ig, '<a href="index.html"><div class="font-headline-md text-headline-md tracking-tighter uppercase text-primary dark:text-primary">GORO DA MANSÃO</div></a>');

    for (const mapping of mappings) {
        content = content.replace(mapping.regex, mapping.replace);
    }
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated links in ${file}`);
}
