import java.util.*;
class Solution {
    int answer = 0;
    int[] numbers;
    int target;
    
    public void func(int v, int sum){
        if(v == numbers.length){
            if(sum == target){
                answer++;
            }
            return;
        }
        else{
            func(v+1, sum + numbers[v]);
            func(v+1, sum - numbers[v]);
        }
    };
    
    public int solution(int[] numbers, int target) {
        this.numbers = numbers;
        this.target = target;
        
        func(0, 0);
        return answer;
    }
}