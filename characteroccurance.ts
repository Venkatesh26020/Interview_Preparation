function charoccurance(str:string):Record<string,Number>{
    let freq:Record<string,number>={}
    for(const char of str){
        freq[char]=((freq[char]||0)+1)
    }
    return freq;
}
console.log(charoccurance('Venkatesh'));