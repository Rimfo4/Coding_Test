function solution(progresses, speeds) {
    var answer = [];
    let queue = [];
    let i = 0;
    for(let data of progresses){
        queue.push([data, 0, speeds[i], i]);
        i++;
    }
    
    let day = {};
    
    while(queue.length){
        let [prog, cnt, s, i] = queue.shift();
        if(prog >= 100 && i === 0){
            if(!day[cnt]) day[cnt] = 0;
            day[cnt] += 1;
            queue.forEach((item) => {
                item[3] -= 1;
            })
        }
        else{
            let sumProg = prog + s;
            queue.push([sumProg, cnt+1, s, i]);
        }
    }
    console.log(day);
    for(let key in day){
        answer.push(day[key]);
    }
    return answer;
}