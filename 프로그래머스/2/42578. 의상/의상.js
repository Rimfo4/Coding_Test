function solution(clothes) {
    var answer = 1;
    let acce = {};
    
    for(let [clothe, type] of clothes){
        if(!acce[type]) acce[type] = 0;
        acce[type]++;
    }
    for(let c in acce){
        answer *= acce[c]+1;
    }
    console.log(acce);
    return answer-1;
}