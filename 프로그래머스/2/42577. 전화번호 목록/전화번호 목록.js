function solution(phone_book) {
    var answer = true;
    // 문자이기에 아스키코드로 정렬
    phone_book.sort();
    
    // console.log(phone_book);
    
    for(let i = 0; i < phone_book.length-1; i++){
        if(phone_book[i+1].indexOf(phone_book[i]) === 0){
            answer = false;
        }
    }
    return answer;
}