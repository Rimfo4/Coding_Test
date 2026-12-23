function solution(begin, target, words) {
    var answer = Infinity;
    if(!words.includes(target)) return 0;
    
    let queue = [];
    queue.push([begin, 0])
    let check = Array.from({length : words.length+1}, () => 0);
    
    while(queue.length){
        let [data, cnt] = queue.shift();
        if(data == target){
            answer = Math.min(answer, cnt);
        }
        else{
            for(let i in words){
                if(diffPoint(data, words[i]) === 1 && check[i] === 0){
                    check[i] = 1;
                    queue.push([words[i], cnt+1]);
                }
            }
        }
    }
    //다른 알파벳의 갯수를 반환하는 함수.
    function diffPoint(a, b){
        let cnt = 0;
        for(let i = 0; i < a.length; i++){
            if(a[i] === b[i]) cnt++;
        }
        return a.length - cnt;
    }
    return answer;
}
