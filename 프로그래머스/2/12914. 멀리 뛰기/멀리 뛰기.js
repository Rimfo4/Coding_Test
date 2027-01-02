function solution(n) {
    var answer = 0;
    let arr = Array.from({length : n}, () => 0);
    console.log(arr);
    //1 => 1, 2 => 2, 3 => 3, 4 => 5
    arr[0] = 1;
    arr[1] = 2;
    
    // if(n > ){
        for(let i = 2; i < n; i++){
            arr[i] = (arr[i-2] + arr[i-1])%1234567;
        }
    // }
    answer = arr[n-1];
    return answer; 
}