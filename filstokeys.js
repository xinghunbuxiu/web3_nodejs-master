const fs = require('fs');

// 读取文件并生成hex块
function fileToHexBlocks(filePath, blockSize = 64) {
    try {
        const fd = fs.openSync(filePath, 'r');
        const stats = fs.fstatSync(fd);
        const fileSize = stats.size;
        const hexBlocks = [];

        // 计算需要读取的块数
        const numBlocks = Math.ceil(fileSize / (blockSize / 2));

        for (let i = 0; i < numBlocks; i++) {
            const buffer = Buffer.alloc(blockSize / 2);
            const bytesRead = fs.readSync(fd, buffer, 0, blockSize / 2, i * (blockSize / 2));
            const hexBlock = buffer.slice(0, bytesRead).toString('hex');
            hexBlocks.push(hexBlock);
        }

        fs.closeSync(fd);
        return hexBlocks;
    } catch (err) {
        console.error(`Error reading file: ${err.message}`);
        return [];
    }
}

// 调用示例
const filePath = "app-other-release-2.5.6-other.apk";  // 替换为你的文件路径
const hexBlocks = fileToHexBlocks(filePath);

// 输出结果
hexBlocks.forEach((block, index) => {
    console.log(`Block ${index + 1}: ${block}`);
    
});
