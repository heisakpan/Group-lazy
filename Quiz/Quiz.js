module.exports=getMonthName;
let i;
function getMonthName (i){
    if (i<1 || i>12) return `Invalid Month`;
    if(i==1) return `January`;
    if(i==2) return `February`;
    if(i==3) return `March`;
    if(i==4) return `April`;
    if(i==5) return `May`;
    if(i==6) return `June`;
    if(i==7) return `July`;
    if(i==8) return `August`;
    if(i==9) return `September`;
    if(i==10) return `October`;
    if(i==11) return `November`;
    if(i==12) return `December`;
    return getMonthName(i);
};
console.log(getMonthName(2));