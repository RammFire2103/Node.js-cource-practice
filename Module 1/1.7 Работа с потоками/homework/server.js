const http = require('http')

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost`)
  console.log(url)
   /*
    TODO: напишите обработчик запроса.
    
    Ответом на запрос к /path/to/file-name должен быть файл, расположенный в директории /public/path/to/file-name.
    Если файл существует, то статус ответа - 200 (OK)
    Если файл не найден (или по указанному пути находится не файл, а директория), то статус ответа - 404 (NOT FOUND)

    Подсказка: используйте поле url для доступа к параметрам GET-запроса.
    Подсказка: используйте fs.access, чтобы проверить, существует ли файл?
    Подсказка: используйте fs.stat, чтобы проверить, что по указанному пути находится файл,а не директория
  */

  res.setHeader('Content-Type', 'text/plain;charset=utf-8')
  res.statusCode = 501
  res.end('Not implemented')
});

module.exports = { server }


