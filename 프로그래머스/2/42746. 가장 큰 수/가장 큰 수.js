function solution(numbers) {
    var answer = '';
    //유니코드 기준 내림차순 정렬
    // numbers.sort().reverse();
    
    //3, 34 라면 앞에 수가 같기에 뒤에 수랑 비교,. 
    // a+b와 a-b를 비교해서 더 높은 값을 앞으로 보내기.
    numbers.sort((a, b) => {
        a = a.toString(); 
        b = b.toString();
        if((a + b) < (b + a)){
            return 1;
        }
        else{
            return -1;
        }
    })
    // console.log(numbers);
    answer = numbers.join("");
    if(answer[0] === "0") return "0";
    else{
        return answer;
        
    }
}