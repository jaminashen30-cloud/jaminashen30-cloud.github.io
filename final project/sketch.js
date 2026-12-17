const stepIds = [
    "intro-box", 
    "story-1", 
    "story-2", 
    "story-3", 
    "story-4"
];

let currentIndex = 0;
let isPlayingGame = false;
let currentStageWon = false;
let activeGame = 0;

const nextBtn = document.getElementById("next-btn");
const canvasContainer = document.getElementById("canvas-container");

nextBtn.addEventListener("click", () => {
    if (!isPlayingGame) {
        document.getElementById(stepIds[currentIndex]).style.display = "none";
        canvasContainer.style.display = "flex";
        nextBtn.style.display = "none";
        isPlayingGame = true;
        currentStageWon = false;
        
        activeGame = currentIndex + 1;
        if (activeGame === 1) setupGame1();
        else if (activeGame === 2) setupGame2();
        else if (activeGame === 3) setupGame3();
        else if (activeGame === 4) setupGame4();
    } else if (currentStageWon) {
        canvasContainer.style.display = "none";
        currentIndex++;

        if (currentIndex < stepIds.length) {
            document.getElementById(stepIds[currentIndex]).style.display = "block";
            isPlayingGame = false;
            currentStageWon = false;

            // 如果当前已经是最后一幕（story-4 包含大结局），直接隐藏按钮，不再进入游戏
            if (currentIndex === stepIds.length - 1) {
                nextBtn.style.display = "none";
            } else {
                nextBtn.innerText = "Enter Game";
                nextBtn.style.display = "block";
            }
        } else {
            nextBtn.style.display = "none";
        }
    }
});

function triggerStageWin() {
    if (!currentStageWon) {
        currentStageWon = true;
        // 如果是通关了第四个游戏，按钮提示显示为查看大结局
        if (currentIndex === stepIds.length - 1) {
            nextBtn.innerText = "View Ending";
        } else {
            nextBtn.innerText = "Continue Story";
        }
        nextBtn.style.display = "block";
    }
}

function setup() {
    let canvas = createCanvas(800, 600);
    canvas.parent("canvas-container");
}

function draw() {
    if (!isPlayingGame) return;
    if (activeGame === 1) drawGame1();
    else if (activeGame === 2) drawGame2();
    else if (activeGame === 3) drawGame3();
    else if (activeGame === 4) drawGame4();
}

function mousePressed() {
    if (!isPlayingGame) return;
    if (activeGame === 1) mousePressedGame1();
}

function keyPressed() {
    if (!isPlayingGame) return false;
    if (activeGame === 3) {
        keyPressedGame3();
        if ([UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW].includes(keyCode)) return false;
    } else if (activeGame === 4) {
        keyPressedGame4();
        if (key === ' ') return false;
    }
}

let g1Engine, g1World, g1Ground, g1LeftWall, g1RightWall;
let g1DroppedBalls = [];
let g1Score = 0;
let g1GameOver = false;

const g1BallSizes = [30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180];
let g1PreviewBall = { size: 30, sizeIndex: 0 };
let g1LastSize = null;
const g1ScoreValues = [1, 5, 10, 30, 60, 100, 150, 210, 280, 360, 450];

const glassColors = [
    [255, 100, 100], [255, 170, 50], [255, 230, 50], 
    [100, 255, 100], [50, 220, 255], [100, 100, 255], 
    [200, 100, 255], [255, 100, 200], [255, 255, 255], 
    [150, 255, 200], [255, 215, 0]
];

function setupGame1() {
    resizeCanvas(800, 600);
    if (typeof Matter === "undefined") return;

    const { Engine, Bodies, Composite, Events } = Matter;
    g1Engine = Engine.create();
    g1World = g1Engine.world;
    g1DroppedBalls = [];
    g1Score = 0;
    g1GameOver = false;

    g1Ground = Bodies.rectangle(width / 2, height - 20, width, 40, { isStatic: true });
    g1LeftWall = Bodies.rectangle(-10, height / 2, 20, height, { isStatic: true });
    g1RightWall = Bodies.rectangle(width + 10, height / 2, 20, height, { isStatic: true });
    Composite.add(g1World, [g1Ground, g1LeftWall, g1RightWall]);

    createPreviewBallGame1();
    Events.on(g1Engine, "collisionStart", handleCollisionsGame1);
}

function drawGame1() {
    background(34);
    if (typeof Matter === "undefined" || !g1Ground) {
        fill(255);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Loading Physics Engine...", width / 2, height / 2);
        return;
    }

    if (!currentStageWon && !g1GameOver) {
        Matter.Engine.update(g1Engine);
    }

    fill(255);
    noStroke();
    rectMode(CENTER);
    rect(g1Ground.position.x, g1Ground.position.y, width, 40);

    stroke(255, 0, 0);
    strokeWeight(2);
    line(0, 60, width, 60);

    fill(255);
    noStroke();
    textSize(22);
    textAlign(LEFT, TOP);
    text(`Score: ${g1Score} / 1955`, 15, 15);

    for (let ball of g1DroppedBalls) {
        drawGlassBall(ball.body.position.x, ball.body.position.y, ball.size, ball.sizeIndex);

        if (ball.body.position.y < 60 && ball.hasCollided && !g1GameOver && !currentStageWon) {
            g1GameOver = true;
        }
    }

    if (g1Score >= 1955 && !currentStageWon) {
        triggerStageWin();
    }

    if (currentStageWon) {
        fill(0, 255, 120);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("CLUES COLLECTED! (Score >= 1955)", width / 2, height / 2);
        return;
    }

    if (g1GameOver) {
        fill(255, 50, 50);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("GAME OVER! Click anywhere to retry", width / 2, height / 2);
        return;
    }

    if (g1PreviewBall) {
        let px = constrain(mouseX, g1PreviewBall.size, width - g1PreviewBall.size);
        drawGlassBall(px, g1PreviewBall.size + 10, g1PreviewBall.size, g1PreviewBall.sizeIndex);
    }
}

function drawGlassBall(x, y, radius, sizeIndex) {
    let col = glassColors[sizeIndex % glassColors.length];
    push();
    noStroke();
    fill(col[0], col[1], col[2], 210);
    ellipse(x, y, radius * 2, radius * 2);

    fill(255, 255, 255, 150);
    arc(x, y - radius * 0.2, radius * 1.4, radius * 1.2, PI, TWO_PI);

    fill(255, 255, 255, 220);
    ellipse(x - radius * 0.3, y - radius * 0.3, radius * 0.3, radius * 0.2);
    pop();
}

function createPreviewBallGame1() {
    const smallestSizes = g1BallSizes.slice(0, 4);
    let size, sizeIndex;
    do {
        sizeIndex = Math.floor(random(smallestSizes.length));
        size = smallestSizes[sizeIndex];
    } while (size === g1LastSize && random() > 0.45);
    g1PreviewBall = { size, sizeIndex };
    g1LastSize = size;
}

function handleCollisionsGame1(event) {
    if (g1GameOver || currentStageWon || typeof Matter === "undefined") return;
    const { Bodies, Composite } = Matter;

    for (let pair of event.pairs) {
        let ballA = g1DroppedBalls.find((b) => b.body === pair.bodyA);
        let ballB = g1DroppedBalls.find((b) => b.body === pair.bodyB);
        if (ballA && ballB) {
            ballA.hasCollided = true;
            ballB.hasCollided = true;
            if (ballA.size === ballB.size) {
                const nextSizeIndex = ballA.sizeIndex + 1;
                if (nextSizeIndex < g1BallSizes.length) {
                    const newSize = g1BallSizes[nextSizeIndex];
                    const midX = (ballA.body.position.x + ballB.body.position.x) / 2;
                    const midY = (ballA.body.position.y + ballB.body.position.y) / 2;
                    const mergedBall = Bodies.circle(midX, midY, newSize, { restitution: 0.5 });
                    Composite.add(g1World, mergedBall);
                    g1DroppedBalls.push({
                        body: mergedBall,
                        size: newSize,
                        sizeIndex: nextSizeIndex,
                        hasCollided: true
                    });
                    g1Score += g1ScoreValues[nextSizeIndex];
                    Composite.remove(g1World, ballA.body);
                    Composite.remove(g1World, ballB.body);
                    g1DroppedBalls = g1DroppedBalls.filter((b) => b !== ballA && b !== ballB);
                }
            }
        }
    }
}

function mousePressedGame1() {
    if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height || typeof Matter === "undefined") return;
    const { Bodies, Composite } = Matter;

    if (g1GameOver) {
        setupGame1();
        return;
    }
    if (!currentStageWon) {
        let px = constrain(mouseX, g1PreviewBall.size, width - g1PreviewBall.size);
        let ball = Bodies.circle(px, g1PreviewBall.size + 10, g1PreviewBall.size, { restitution: 0.4 });
        Composite.add(g1World, ball);
        g1DroppedBalls.push({
            body: ball,
            size: g1PreviewBall.size,
            sizeIndex: g1PreviewBall.sizeIndex,
            hasCollided: false
        });
        createPreviewBallGame1();
    }
}

let arBodyX = [], arBodyY = [];
let lastMouseX = 0, lastMouseY = 0;
let maxLength = 1;
let f1x, f1y, f2x, f2y, f3x, f3y;

function setupGame2() {
    resizeCanvas(800, 600);
    arBodyX = [width / 2];
    arBodyY = [height / 2];
    maxLength = 1;
    f1x = random(20, width - 20); f1y = random(20, height - 20);
    f2x = random(20, width - 20); f2y = random(20, height - 20);
    f3x = random(20, width - 20); f3y = random(20, height - 20);
}

function drawGame2() {
    background(0);

    if (maxLength >= 500) {
        triggerStageWin();
        fill(0, 255, 120);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("ALL ITEMS COLLECTED! (Length: 500)", width / 2, height / 2);
        return;
    }

    let mx = constrain(mouseX, 0, width);
    let my = constrain(mouseY, 0, height);

    if (lastMouseX != mx || lastMouseY != my) {
        arBodyX.push(mx);
        arBodyY.push(my);
        while (arBodyX.length > maxLength) {
            arBodyX.shift();
            arBodyY.shift();
        }
    }
    lastMouseX = mx;
    lastMouseY = my;

    for (let i = 0; i < arBodyX.length; i++) {
        fill(40, 170, 120);
        noStroke();
        circle(arBodyX[i], arBodyY[i], 30);
    }

    let fruits = [
        { x: f1x, y: f1y, c: "orange" },
        { x: f2x, y: f2y, c: "red" },
        { x: f3x, y: f3y, c: "yellow" }
    ];

    for (let f of fruits) {
        let d = dist(f.x, f.y, mx, my);
        if (d < 25) {
            maxLength += 20;
            f.x = random(20, width - 20);
            f.y = random(20, height - 20);
        } else if (d < 60) {
            let angle = atan2(f.y - my, f.x - mx);
            f.x = constrain(f.x + cos(angle) * 3, 15, width - 15);
            f.y = constrain(f.y + sin(angle) * 3, 15, height - 15);
        }
        fill(f.c);
        circle(f.x, f.y, 12);
    }

    f1x = fruits[0].x; f1y = fruits[0].y;
    f2x = fruits[1].x; f2y = fruits[1].y;
    f3x = fruits[2].x; f3y = fruits[2].y;

    fill(255);
    textSize(18);
    textAlign(LEFT, TOP);
    text(`Length: ${maxLength} / 500`, 15, 15);
}

let cols, rows;
let w = 40;
let grid = [];
let currentCellMaze;
let stack = [];
let playerI = 0, playerJ = 0;
let mazeGenerated = false;
let mazeWinCount = 0;

function setupGame3() {
    resizeCanvas(600, 600);
    mazeWinCount = 0;
    resetSingleMaze();
}

function resetSingleMaze() {
    cols = floor(width / w);
    rows = floor(height / w);
    grid = [];
    stack = [];
    playerI = 0;
    playerJ = 0;
    mazeGenerated = false;

    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
            grid.push(new MazeCell(i, j));
        }
    }
    if (grid.length > 0) {
        currentCellMaze = grid[0];
    }
}

function drawGame3() {
    background(51);

    if (mazeWinCount >= 3) {
        triggerStageWin();
        fill(0, 255, 120);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("ALL NOTES DELIVERED! (3/3 Wins)", width / 2, height / 2);
        return;
    }

    for (let i = 0; i < grid.length; i++) {
        grid[i].show();
    }

    if (!mazeGenerated && currentCellMaze) {
        for (let step = 0; step < 10; step++) {
            currentCellMaze.visited = true;
            let next = currentCellMaze.checkNeighbors();
            if (next) {
                next.visited = true;
                stack.push(currentCellMaze);
                removeMazeWalls(currentCellMaze, next);
                currentCellMaze = next;
            } else if (stack.length > 0) {
                currentCellMaze = stack.pop();
            } else {
                mazeGenerated = true;
                break;
            }
        }
    } else {
        fill(0, 255, 100);
        noStroke();
        rectMode(CORNER);
        rect((cols - 1) * w + 8, (rows - 1) * w + 8, w - 16, w - 16);

        fill(255, 220, 0);
        ellipse(playerI * w + w / 2, playerJ * w + w / 2, w * 0.5);

        if (playerI === cols - 1 && playerJ === rows - 1) {
            mazeWinCount++;
            if (mazeWinCount < 3) {
                resetSingleMaze();
            }
        }
    }

    fill(255);
    noStroke();
    textSize(18);
    textAlign(LEFT, TOP);
    text(`Notes Delivered: ${mazeWinCount} / 3 (Use Arrow Keys)`, 10, 10);
}

function keyPressedGame3() {
    if (!mazeGenerated || mazeWinCount >= 3) return;
    let idx = mazeIndex(playerI, playerJ);
    if (idx === -1) return;
    let curr = grid[idx];
    
    if (keyCode === UP_ARROW && !curr.walls[0]) playerJ--;
    else if (keyCode === RIGHT_ARROW && !curr.walls[1]) playerI++;
    else if (keyCode === DOWN_ARROW && !curr.walls[2]) playerJ++;
    else if (keyCode === LEFT_ARROW && !curr.walls[3]) playerI--;
}

function mazeIndex(i, j) {
    if (i < 0 || j < 0 || i > cols - 1 || j > rows - 1) return -1;
    return i + j * cols;
}

function removeMazeWalls(a, b) {
    let x = a.i - b.i;
    if (x === 1) { a.walls[3] = false; b.walls[1] = false; }
    else if (x === -1) { a.walls[1] = false; b.walls[3] = false; }
    let y = a.j - b.j;
    if (y === 1) { a.walls[0] = false; b.walls[2] = false; }
    else if (y === -1) { a.walls[2] = false; b.walls[0] = false; }
}

function MazeCell(i, j) {
    this.i = i;
    this.j = j;
    this.walls = [true, true, true, true];
    this.visited = false;

    this.checkNeighbors = function() {
        let neighbors = [];
        let top = grid[mazeIndex(i, j - 1)];
        let right = grid[mazeIndex(i + 1, j)];
        let bottom = grid[mazeIndex(i, j + 1)];
        let left = grid[mazeIndex(i - 1, j)];

        if (top && !top.visited) neighbors.push(top);
        if (right && !right.visited) neighbors.push(right);
        if (bottom && !bottom.visited) neighbors.push(bottom);
        if (left && !left.visited) neighbors.push(left);

        if (neighbors.length > 0) {
            return neighbors[floor(random(neighbors.length))];
        }
        return undefined;
    };

    this.show = function() {
        let x = this.i * w;
        let y = this.j * w;
        stroke(255);
        strokeWeight(2);
        if (this.walls[0]) line(x, y, x + w, y);
        if (this.walls[1]) line(x + w, y, x + w, y + w);
        if (this.walls[2]) line(x + w, y + w, x, y + w);
        if (this.walls[3]) line(x, y + w, x, y);

        if (this.visited) {
            noStroke();
            fill(100, 50, 150, 100);
            rectMode(CORNER);
            rect(x, y, w, w);
        }
    };
}

let ballX = [], ballY = [], ballSpeedX = [], ballSpeedY = [], ballSize = [], ballColor = [];
let waterX = [], waterY = [], waterSpeedX = [], waterSpeedY = [], waterAlpha = [];
let gunTimer = 0;
let eliminatedCount = 0;
let currentBatchSize = 60;

function setupGame4() {
    resizeCanvas(640, 360);
    ballX = []; ballY = []; ballSpeedX = []; ballSpeedY = []; ballSize = []; ballColor = [];
    waterX = []; waterY = []; waterSpeedX = []; waterSpeedY = []; waterAlpha = [];
    eliminatedCount = 0;
    currentBatchSize = 60;
    spawnFireBalls(currentBatchSize);
}

function spawnFireBalls(count) {
    if (count <= 0) return;
    for (let i = 0; i < count; i++) {
        ballX.push(random(150, width - 30));
        ballY.push(random(30, height - 30));
        ballSpeedX.push(random(-5, 5));
        ballSpeedY.push(random(-5, 5));
        ballSize.push(random(20, 45));
        ballColor.push(i % 2 === 0 ? color(255, 80, 30) : color(255, 180, 0));
    }
}

function drawGame4() {
    background(0);
    noStroke();

    if (ballX.length === 0 && currentBatchSize <= 0) {
        triggerStageWin();
        fill(0, 255, 120);
        textSize(28);
        textAlign(CENTER, CENTER);
        text("ALL FLAMES EXTINGUISHED!", width / 2, height / 2);
        return;
    }

    for (let i = 0; i < ballX.length; i++) {
        fill(ballColor[i]);
        ellipse(ballX[i], ballY[i], ballSize[i], ballSize[i]);
        ballX[i] += ballSpeedX[i];
        ballY[i] += ballSpeedY[i];

        let radius = ballSize[i] / 2;
        if (ballX[i] > width - radius || ballX[i] < radius) ballSpeedX[i] = -ballSpeedX[i];
        if (ballY[i] > height - radius || ballY[i] < radius) ballSpeedY[i] = -ballSpeedY[i];
    }

    for (let i = waterX.length - 1; i >= 0; i--) {
        fill(100, 200, 255, waterAlpha[i]);
        ellipse(waterX[i], waterY[i], 10, 10);
        waterX[i] += waterSpeedX[i];
        waterY[i] += waterSpeedY[i];
        waterAlpha[i] -= 12;

        for (let j = ballX.length - 1; j >= 0; j--) {
            let d = dist(waterX[i], waterY[i], ballX[j], ballY[j]);
            if (d < ballSize[j] / 2 + 5) {
                ballX.splice(j, 1);
                ballY.splice(j, 1);
                ballSpeedX.splice(j, 1);
                ballSpeedY.splice(j, 1);
                ballSize.splice(j, 1);
                ballColor.splice(j, 1);
                
                eliminatedCount++;
                if (eliminatedCount % 40 === 0) {
                    currentBatchSize -= 20;
                    spawnFireBalls(currentBatchSize);
                }
            }
        }

        if (waterAlpha[i] <= 0) {
            waterX.splice(i, 1);
            waterY.splice(i, 1);
            waterSpeedX.splice(i, 1);
            waterSpeedY.splice(i, 1);
            waterAlpha.splice(i, 1);
        }
    }

    if (gunTimer > 0) {
        drawWaterGun();
        gunTimer--;
    }

    fill(255);
    textSize(16);
    textAlign(LEFT, TOP);
    text(`Flames Left: ${ballX.length} | Extinguished: ${eliminatedCount} (Press SPACE to shoot water)`, 15, 15);
}

function drawWaterGun() {
    push();
    translate(20, height / 2);
    fill(255, 200, 0);
    rectMode(CORNER);
    rect(0, -10, 45, 16, 4);
    fill(0, 150, 255);
    rect(10, -22, 25, 12, 6);
    fill(255, 100, 0);
    rect(45, -7, 8, 10, 2);
    rect(5, 6, 12, 20, 3);
    pop();
}

function keyPressedGame4() {
    if (key === ' ') {
        gunTimer = 25;
        for (let i = 0; i < 40; i++) {
            waterX.push(75);
            waterY.push(height / 2 - 2 + random(-20, 20));
            waterSpeedX.push(random(12, 22));
            waterSpeedY.push(random(-6, 6));
            waterAlpha.push(255);
        }
    }
}