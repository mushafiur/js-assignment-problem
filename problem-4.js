/*function signature/sample */
function gonoVote(array) {
          //write your code here
          if(Array.isArray(array) !== true){
            return 'Invalid';
          }
          
          let haVote = 0;
          let naVote = 0;
          for(const vote of array){
            if(vote === 'ha'){
                haVote = haVote + 1;
            }else if(vote === 'na'){
                naVote = naVote + 1;
            }
          }

          if(haVote > naVote){
            return true;
          }else if(haVote === naVote){
            return 'equal';
          }else{
            return false;
          }
}