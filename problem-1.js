/*function signature/sample */
function newPrice(currentPrice , discount ) {
          // You have to write your code here
          if(typeof currentPrice !== 'number' || typeof discount !== 'number'){
            return "Invalid";
          }else if(discount < 0 || discount > 100){
            return "Invalid";
          }

          let discountAmount = currentPrice * discount / 100;
          let newPrice = currentPrice - discountAmount;
          let decimalPrice = newPrice.toFixed(3);
          return decimalPrice;
}