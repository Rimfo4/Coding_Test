function solution(new_id) {
    var answer = '';
    const truthWord = ['-', '_', '.'];
    
    new_id = new_id.toLowerCase();
    new_id = stepTwo(new_id);
    //3, 4단계
    let str = "";
    let dot = false;
    for(let i = 0; i < new_id.length; i++){
        if(new_id[i] === "."){
            if(!dot){
                str += new_id[i];
                dot = true;    
            }
        }
        else{
            str += new_id[i];
            dot = false;
        }
    }
    
    if(str[0] === '.') {
        str = str.slice(1);
    }
    if(str[str.length-1] === '.'){
        str = str.slice(0, str.length-1);
    }
    //5, 6단계
    if(str.length === 0){
        new_id = "a";
    }
    else if(str.length >= 16){
        new_id = str.slice(0, 15);
        if(new_id[new_id.length-1] === '.'){
            new_id = new_id.slice(0, new_id.length-1);
        }
    }
    else{
        new_id = str;
    }
    //7단계
    const lastWord = new_id[new_id.length-1];
    new_id = new_id.padEnd(3, lastWord);
    
    //2단계 작업
    function stepTwo(str){
        let result = '';
        for(let c of str){
            let flag = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
            if(truthWord.includes(c) || flag){
                result += c;
            }
        }
        return result;
    }
    answer = new_id;
    return answer;
}