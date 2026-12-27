function solution(s) {
    var answer = 0;
    let arr = s.split("");
    
    for(let i = 0; i < s.length; i++){
        let pass = true;
        let stack = [];
        // console.log(arr);
        for(let c of arr){
            if(c === '[' || c === '{' || c === '('){
                stack.push(c);
            }
            else{
                if(!stack.length){
                    pass = false;
                    break;
                }
                let x = stack.pop();
                
                if(x == "[" && c != "]"
                   || x == "{" && c != "}"
                   || x == "(" && c != ")"){
                    pass = false;
                    break;
                }
            }
        }
        if(pass && !stack.length) answer++;
        
        let first = arr.shift();
        arr.push(first); 
    }
    return answer;
}