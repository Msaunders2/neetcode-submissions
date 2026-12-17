class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let map = new Map();
        let maxLen = 0;
        let maxFreq = 0;
        let start = 0;

        for(let end = 0; end < s.length; end++){
            //first entry or new entry
            if(!map.has(s[end])){
                map.set(s[end], 1);
            }else{
                map.set(s[end], map.get(s[end]) + 1);
            }

            maxFreq = Math.max(maxFreq, map.get(s[end]));

            while((end - start + 1) - maxFreq > k){
                map.set(s[start], map.get(s[start]) - 1);
                start++;
            }
                
            maxLen = Math.max(maxLen, end-  start + 1);

        }

        return maxLen;

    }
}
