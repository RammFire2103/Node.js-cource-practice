const fs = require("fs");

async function write(writable, data) {
	return new Promise(resolve => {
		const isReady = writable.write(data);
		if (isReady) {
			return resolve();
		}
		
		writable.once('drain', resolve);
	})
}

(async () => {
	const text = "orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
	const fileStream = fs.createWriteStream('sample-text.txt');
	for (let i = 0; i < 10000000; i++){
		await write(fileStream, text);
    console.log("chunk write")
	}
	fileStream.end();
})()