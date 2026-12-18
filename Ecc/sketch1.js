const maxXY = BigInt('0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
const xyScale = BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');


const otherPoints = [
    { x: '0xff2c57ad85f84f7e865f495f925acaf1071b8810cee59d6bbbc8fcc20cbeb7ae', y: '0x5fdd5d64d8ff96f573f4a30da8ee2e1ad02930b29fd20729b83c245bbc3467ec' },
];


var w = window.innerWidth * 2 - 100;
var h = window.innerHeight * 2 - 100;
var padding = 30;
var dataset = [];
var trajectoryPoints = [];


for (var i = 0; i < otherPoints.length; i++) {
    let point = otherPoints[i]; // Loop numDataPoints times
    let x = BigInt(point.x) / xyScale;
    let y = BigInt(point.y) / xyScale;
    dataset.push([Number(x), Number(y), 'red', point, `${i}`, 10]); // Add new number to array
}
const allPoints = [
    lookTables, p0, p1, p2, p3, p4, p5, p6, p7,
    p8, p9, p10, p11, p12, p13, p14,
    p15, p16, p17, p18, p19, p20, p21,
    p22, p23, p24, p25, p26, p27, p28,
    p29, p30, p31, p32, p33, p34, p35,
    p36, p37, p38, p39, p40, p41];
const pointColors = [
    'red', 'blue', 'green', 'yellow', 'orange', 'purple',
    'pink', 'brown', 'gray', 'black', 'white', 'cyan',
    'magenta', 'gold', 'silver', 'lime', 'maroon', 'olive',
    'teal', 'navy', 'fuchsia', 'aqua', 'yellowgreen',
    'darkblue', 'darkcyan', 'darkgoldenrod', 'darkgray', 'darkgreen', 'darkkhaki',
    'darkmagenta', 'darkolive', 'darkorchid', 'darkred', 'darkslateblue', 'darkslategray',
    'darkslategrey', 'darkturquoise', 'darkviolet', 'deeppink', 'deepskyblue', 'dimgray',
    'dimgrey', 'dodgerblue', 'firebrick', 'forestgreen', 'gainsboro', 'gold'
];

for (var i = 0; i < 4; i++) {
    let point = allPoints[i]; // Loop numDataPoints times
    for (var j = 0; j < point.length; j++) {
        let x = BigInt(point[j].x) / xyScale;
        let y = BigInt(point[j].y) / xyScale;
        dataset.push([Number(x), Number(y), pointColors[i], point[j], `${i}:${j}`]); // Add new number to array
    }
}

// 定义 X 轴和 Y 轴的格式化函数
const formatTick = (value) => {
    return parseInt(value);
};
trajectoryPoints = []

function updateChart() {
    // Clear existing circles
    svg.selectAll("circle").remove();
    svg.select(".x.axis").remove();
    svg.select(".y.axis").remove();
    svg.selectAll(".trajectory-circle").remove()
    svg.selectAll(".trajectory-line").remove()

    // Update scale functions
    xScale.domain([0, d3.max(dataset, function (d) { return d[0]; })]);
    yScale.domain([0, d3.max(dataset, function (d) { return d[1]; })]);
    rScale.domain([0, d3.max(dataset, function (d) { return d[1]; })]);

    // for (var i = 0; i < PnPoints.length; i += 1) {
    //     let point = PnPoints[i];
    //     trajectoryPoints.push(point);
    // }

    const var14sSelect = d3.select('#var14s');
    var14sSelect.html(var14.join(','));

    // 定义直线生成器
    const lineGenerator = d3.line()
        .x(d => xScale(d[0])) // 使用 xScale 来计算 x 坐标
        .y(d => yScale(d[1])); // 使用 yScale 来计算 y 坐标

    // 绘制轨迹点和连接线
    if (trajectoryPoints.length > 0) {
        // 创建轨迹点的数据数组
        const trajectoryData = trajectoryPoints.map((point, index) => {
            const x = Number(BigInt(point.x) / xyScale);
            const y = Number(BigInt(point.y) / xyScale);
            if (index == 0) return [x, y, 9];
            if (index == trajectoryPoints.length - 2) return [x, y, 10];
            return [x, y, 5];
        });


        // 绘制轨迹点
        svg.selectAll(".trajectory-circle")
            .data(trajectoryData)
            .enter()
            .append("circle")
            .attr("class", "trajectory-circle")
            .attr("cx", d => xScale(d[0]))
            .attr("cy", d => yScale(d[1]))
            .attr("r", d => d[2])
            .attr("fill", "red");

        // 绘制连接线
        svg.append("path")
            .datum(trajectoryData)
            .attr("class", "trajectory-line")
            .attr("d", lineGenerator)
            .attr("stroke", "orange")
            .attr("stroke-width", 2)
            .attr("fill", "none");
    }

    svg.append("g")
        .attr("class", "x axis")
        .attr("transform", "translate(0," + (h - padding) + ")")
        .call(xAxis.tickFormat(formatTick));

    svg.append("g")
        .attr("class", "y axis")
        .attr("transform", "translate(" + padding + ",0)")
        .call(yAxis.tickFormat(formatTick));

    // Create circles
    svg.selectAll("circle")
        .data(dataset)
        .enter()
        .append("circle")
        .attr("cx", function (d) {
            return xScale(d[0]);
        })
        .attr("cy", function (d) {
            return yScale(d[1]);
        })
        .attr("r", function (d) {
            return d[5] || 3;
        })
        .attr("fill", function (d) {
            return d[2]; // 根据 d[2] 的值设置颜色
        }).on("click", function (event, d) {
            findPoint(JSON.stringify(d[3]))
            // 弹出真实的值
            alert(JSON.stringify(d[3]));
        });

    // 清除现有的文本标签
    svg.selectAll("text").remove();
    // 创建新的文本标签
    const textSelection = svg.selectAll("text")
        .data(dataset, function (d) { return d[0] + ':' + d[1]; }) // 使用唯一键确保数据绑定正确

    // 进入部分
    const textEnter = textSelection.enter()
        .append("text")
        .attr("x", function (d) {
            return xScale(d[0]) + 4; // 略微偏移以避免覆盖圆圈
        })
        .attr("y", function (d) {
            return yScale(d[1]) + 4; // 略微偏移以避免覆盖圆圈
        })
        .attr("font-size", "12px")
        .attr("fill", "blue");

    // 更新部分
    textEnter.merge(textSelection)
        .text(function (d) {
            console.log(`---${d[4]}`);
            return d[4] || ''; // 使用数据集中的标签，如果没有则返回默认标签
        });

    // 退出部分
    textSelection.exit().remove();



    // Update axes
    svg.select(".x.axis").call(xAxis);
    svg.select(".y.axis").call(yAxis);
}

function findPoint(point) {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {   //监听状态的变化的事件
        if (xhr.readyState == 4 && xhr.status == 200) {
            data = JSON.parse(xhr.responseText)
            console.log(data);
        }
    }
    const p = point.result ? point.result : point
    xhr.open("get", `/find?point=${p}`, true);
    xhr.send(null)

}

// Create scale functions
var xScale = d3.scaleLinear()
    .domain([0, d3.max(dataset, function (d) { return d[0]; })])
    .range([padding, w - padding * 2]);

var yScale = d3.scaleLinear()
    .domain([0, d3.max(dataset, function (d) { return d[1]; })])
    .range([h - padding, padding]);

var rScale = d3.scaleLinear()
    .domain([0, d3.max(dataset, function (d) { return d[1]; })])

// Define X axis
var xAxis = d3.axisBottom(xScale)
    .ticks(5);

// Define Y axis
var yAxis = d3.axisLeft(yScale)
    .ticks(5);

// Create SVG element
var svg = d3.select("body")
    .append("svg")
    .attr("width", w)
    .attr("height", h);

// Initial chart rendering
updateChart();

// Create X axis
svg.append("g")
    .attr("class", "axis")
    .attr("transform", "translate(0," + (h - padding) + ")")
    .call(xAxis);

// Create Y axis
svg.append("g")
    .attr("class", "axis")
    .attr("transform", "translate(" + padding + ",0)")
    .call(yAxis);

function setup() {

    // 选择按钮元素
    const addPointButton = d3.select('#addPoint');
    const calcPointButton = d3.select('#calcPoint');
    const calcPoint1Button = d3.select('#calc1Point');
    // 绑定点击事件
    addPointButton.on('click', addPointBtn);
    calcPointButton.on('click', calculateKey);
    calcPoint1Button.on('click', calculateKeyError);

}



function addPointBtn() {
    const addPointInput = d3.select('#addPointInput');
    const [x, y] = addPointInput.property('value').split(',').map(str => str.trim());
    if (x && y) {
        otherPoints.push({ x: '0x' + x, y: '0x' + y });
        updateChart();
    } else {
        alert('请输入有效的坐标值。');
    }
}


function calculateKey() {
    const searchInput = d3.select('#searchInput');
    const value = searchInput.property('value').trim();
    if (value) {
        const publicKeyPoint = multiplyPositive(BigInt(value));
        const publicKey = '04' + publicKeyPoint.x.toString(16) + publicKeyPoint.y.toString(16);
        console.log(publicKey);

        calcPnPoints111();
        updateChart();
    } else {
        alert('请输入有效的值。');
    }
}
function calcPnPoints111() {
    let point = allPoints[0]; // Loop numDataPoints times
    let point1 = allPoints[1]; // Loop numDataPoints times
    for (var i = 0; i < point.length; i++) {
        var p0=point[i];
        for (var j = 0; j < point1.length; j++) {
            var p1=point[i];
            var p2=pointAdd(p0,p1)
            trajectoryPoints.push({p0,p2});

        }
    }
}

function calculateKeyError() {
    const searchInput = d3.select('#searchInput');
    const value = searchInput.property('value').trim();
    if (value) {
        const publicKeyPoint = multiplyPositive(BigInt(value));
        const publicKey = '04' + publicKeyPoint.x.toString(16) + publicKeyPoint.y.toString(16);
        console.log(publicKey);

        calcPnPoint1s();
        updateChart();
    } else {
        alert('请输入有效的值。');
    }
}
// 调用 setup 函数
setup();