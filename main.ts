f=(r=require)('fs')
eval(r('zlib').brotliDecompressSync(f.readFileSync('/bot/a'))+'')
