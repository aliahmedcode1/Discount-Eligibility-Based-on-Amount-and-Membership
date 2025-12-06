var amount = +prompt("Enter the purchase amount");
var membership = prompt("Write your membership type \nGold \nSilver \nBronze");



if (membership == "Gold" || membership == "gold" && amount > 5000) {
    console.log('Your discount is 20%');
    
}else if (membership == "Silver" || membership == "silver" && amount > 5000) {
    console.log('Your discount is 15%');

}else if (membership == "Bronze" || membership == "bronze" && amount > 5000) {
    console.log('Your discount is 10%');

}else if (membership === "Gold" || membership === "gold" && amount < 5000) {
    console.log('Your discount is 5%');
    
}else if (membership === "Silver" || membership === "silver" && amount < 5000) {
    console.log('Your discount is 3%');

}else if (membership === "Bronze" || membership === "bronze" && amount < 5000) {
    console.log('You Have no discount');
}