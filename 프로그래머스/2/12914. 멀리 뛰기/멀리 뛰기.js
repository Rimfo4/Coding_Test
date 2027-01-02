function solution(n) {
    var answer = 0;
    let arr = Array.from({length : n}, () => 0);
    //DFS로 풀면 시간복잡도 문제 => DP 방식으로 쪼개야함.
    //1 => 1, 2 => 2, 3 => 3, 4 => 5
    arr[0] = 1;
    arr[1] = 2;
    for(let i = 2; i < n; i++){
        arr[i] = (arr[i-2] + arr[i-1])%1234567;
    }
    answer = arr[n-1];
    return answer; 
}