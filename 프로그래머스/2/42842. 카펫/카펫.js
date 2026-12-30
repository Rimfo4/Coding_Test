function solution(brown, yellow) {
    var answer = [];
    const n = brown+yellow;
    let group = [];
    
    for(let i = 1; i < Math.floor(n/2); i++){
        if((n%i) === 0 && i >= (n/i)){
            group.push([i, n/i]);
        }
    }
    for(let [garo, sero] of group){
        let outside = (garo-1 + sero-1) * 2;
        if(brown === outside){
            answer.push(garo, sero);
        }
    }
    return answer;
}