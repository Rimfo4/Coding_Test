function solution(maps) {
    var answer = -1;
    
    
    const dx = [-1, 0, 1, 0];
    const dy = [0, -1, 0, 1];
    const n = maps.length-1;
    const m = maps[0].length-1;
    
    let queue = [];
    queue.push([0, 0, 0]);
    maps[0][0] = 0;
    while(queue.length){
        let [x, y, cnt] = queue.shift();
        if(x === n && y === m){
            return cnt+1;
        }
        for(let i = 0; i < 4; i++){
            const sumX = x + dx[i];
            const sumY = y + dy[i];
            if(maps[sumX]?.[sumY] === 1){
                queue.push([sumX, sumY, cnt+1]);
                maps[sumX][sumY] = 0;
            }
        }
    }
    return answer;
}