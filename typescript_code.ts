export {};

// filter the even numbers
let element:number[]=[1,2,4,3,6,5,10,12];
let even:number[]=element.filter((num)=>{return num%2===0})
console.log('The even numbers are:'+even)

// Multiply each num of the array by 2
let mapelement:number[]=[2,3,4,5,6,7,10];
let newmapelement:number[]=mapelement.map((nums)=>{return nums*2})
console.log('The new elements are:'+newmapelement)

// Find the duplicate elements from the array
let score:number[]=[20,25,25,24,23,23];
let seen:number[]=[];
let duplicates:number[]=[]
for(let i=0;i<=score.length-1;i++){
    if(!seen.includes(score[i])){
        seen.push(score[i])
    }
    else{
        duplicates.push(score[i])
    }
}
console.log(`The duplicate elements are:`+duplicates)

// Remove duplicate elements from the array
let marks:number[]=[21,22,23,23,22,20,25,20];
let duplicate:number[]=[];
for(let i=0;i<=marks.length-1;i++){
    if(!duplicate.includes(marks[i])){
        duplicate.push(marks[i])
    }
}
console.log(`The unique elements are:`+duplicate)

// reverse the string with spaces in their original position


let word:string='My Name is Venkatesh';
let left=0;
let right=word.length-1;
let char=word.split('');
let result=''
while(left<right){
    if(char[left]===' '){
        left++
    }
    else if(char[right]===' '){
        right--
    }
    else{
        let temp=char[left];
        char[left]=char[right];
        char[right]=temp;
        left++;
        right--;
    }
    result=char.join('')
}
console.log('Reverse of the sentence is:'+result);

