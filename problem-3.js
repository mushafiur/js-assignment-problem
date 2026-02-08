/*function signature/sample */
function finalScore (omr) {
          //write your code here
        let right = omr.right;
        let wrong = omr.wrong;
        let skip = omr.skip;

        if(right + wrong + skip !== 100){
            return 'Invalid';
        }

        let total = (right * 1) + (wrong * -0.5) + (skip * 0);
        return Math.round(total);

}