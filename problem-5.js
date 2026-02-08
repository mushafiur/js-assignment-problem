/*function signature/sample */
function  analyzeText(str) {
          // You have to write your code here
          if(typeof str !== 'string' || str === ''){
            return 'Invalid';
          }

          let splitWord = str.split(' ');

          let bigWord = splitWord[0];

          for(const word of splitWord){
            if(word.length > bigWord.length){
                bigWord = word;
            }
          }

          let total = splitWord.join('');
          let totalLength = total.length;

          return {
            longwords: bigWord,
            token:  totalLength
          }
}
