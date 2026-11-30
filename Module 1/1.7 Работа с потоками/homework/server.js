const http = require('http')
const path = require('path')
const fs = require('fs')

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost`)
  // console.log(url.pathname)
   /*
    TODO: напишите обработчик запроса.
    
    Ответом на запрос к /path/to/file-name должен быть файл, расположенный в директории /public/path/to/file-name.
    Если файл существует, то статус ответа - 200 (OK)
    Если файл не найден (или по указанному пути находится не файл, а директория), то статус ответа - 404 (NOT FOUND)

    Подсказка: используйте поле url для доступа к параметрам GET-запроса.
    Подсказка: используйте fs.access, чтобы проверить, существует ли файл?
    Подсказка: используйте fs.stat, чтобы проверить, что по указанному пути находится файл,а не директория
  */
  // fs.access('./test/test.txt')
  try {
    const filePath = path.join(__dirname, 'public', url.pathname)
   await fs.promises.access(filePath)
    console.log(filePath)

   const stat = await fs.promises.stat(filePath)
   if (!stat.isFile()) {
     res.statusCode = 404
     return res.end('Not found')
   }

   res.setHeader('Content-Type', 'text/plain;charset=utf-8')
   res.statusCode = 200
   fs.createReadStream(filePath).pipe(res)
  } catch (err){
    console.log(err)
    res.setHeader('Content-Type', 'text/plain;charset=utf-8')
    res.statusCode = 404
    res.end('Not found')
  }
});

module.exports = { server }


