function solution(n, computers) {
    var answer = 0;
    // [
    // [1, 1, 0],
    // [1, 1, 0], 
    // [0, 0, 1]
    // ]
    
    let check = Array.from({length : n}, () => 0);
    console.log(check);
    
    for(let i = 0; i < n; i++){
        if(check[i] === 0){
            answer++;
            check[i] = 1;
            DFS(i);
        }
    }
    
    function DFS(v){
        let adjs = computers[v];
//         let send = true;
        
//         for(let index in adjs){
//             if(adjs[index] === 1 && check[index] === 0){
//                 send = false;
//             }
//         }
        
//         if(send){
            
//             return 
//         }
//         else{
            for(let i in adjs){
                if(adjs[i] === 1 && check[i] === 0){
                    check[i] = 1;
                    DFS(i);
                }
            }
        // }
    }
    return answer;
}