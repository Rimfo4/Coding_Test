function solution(n, edge) {
    var answer = 0;
    let node = {};
    
    for(let i = 1; i <= n; i++){
        node[i] = [];
    }
    for(let [st, end] of edge){
        node[st].push(end);
        node[end].push(st);
    }

    let queue = [];
    queue.push(1);
    let check = Array.from({length : n+1}, () => 0);
    check[1] = 1;
    let weight = Array.from({length : n+1}, () => 0);
    
    while(queue.length){
        let i = queue.shift();
        for(let adj of node[i]){
            if(check[adj] === 0){
                queue.push(adj);
                check[adj] = 1;
                weight[adj] = weight[i]+1;
            }
        }
    }
    // console.log(node);
    // console.log(check);
    // console.log(weight);
    let max = Math.max(...weight);
    weight.forEach((w) => {
        if(w === max) answer++;
    })
    return answer;
}