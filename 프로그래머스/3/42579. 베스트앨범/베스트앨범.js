function solution(genres, plays) {
    var answer = [];
    
    let albums = {};
    let types = {};
    
    //[i, 조회수]로 묶고, 총 조회수 객체로 정리하기.
    for(let i in genres){
        const g = genres[i];
        if(!albums[g]){
            albums[g] = [];
        }
        albums[g].push([i, plays[i]]);
        
        if(!types[g]) {
            types[g] = 0;   
        }
        types[g] += plays[i];
    }
    console.log(albums);
    
    let rank = [];
    // 키와 값의 위치 바꾸기. 총 조회수를 내림차순 rank.
    for(let t in types){
        let cnt = types[t];
        rank.push(cnt);
        types[cnt] = t;
        delete types[t];
    }
    rank.sort((a, b) => b- a);
    
    // console.log(types);
    for(let cnt of rank){
        const g = types[cnt];
        albums[g].sort((m1, m2) => m2[1] - m1[1]);
        
        for(let i = 0; i < albums[g].length; i++){
            if(i >= 2) break;
            const music = albums[g];
            answer.push(Number(music[i][0]));
        }
    }
    return answer;
}