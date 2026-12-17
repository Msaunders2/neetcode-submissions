class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let map = new Map();
        let maxFreq = 0;
        let maxLen = 0;

        //sliding window approach
        let start = 0;
        for(let end = 0; end < s.length; end++){
            //new element
            if(!map.has(s[end])){
                map.set(s[end], 1);
            }else{
            //no new element 
                map.set(s[end], map.get(s[end]) + 1);
            }

        //max freq element update. Either the old val or number of occurances of the curr element 
            maxFreq = Math.max(maxFreq, map.get(s[end]));

        //check if replacement needed: replacements = (end - start) - 1) - maxfreq 
        //curr postion (0 indexed) - mostfreq elemet 

            while((end - start + 1) - maxFreq > k){
                map.set(s[start], map.get(s[start]) - 1);
                start++;
            }

            maxLen = Math.max(maxLen, (end - start + 1));
        }

        return maxLen;
    }
}
