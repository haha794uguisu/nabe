let hurigana = [
    "",
    "ｲﾁ",
    "ﾆ",
    "ｻｧﾝ",
    "ﾖﾝ",
    "ｺﾞ",
    "ﾛｸ",
    "ｼﾁ",
    "ﾊﾁ",
    "ｷｭｳ",
    "",
    "ｼﾞｭｳ",
    "ﾋｬｸ",
    "ｾﾝ",
    "ﾏﾝ",
    "ｼﾞｭｳﾏﾝ",
    "ﾋｬｸﾏﾝ",
    "ｾﾝﾏﾝ",
    "ｵｸ",
]

let number = 1;
let script;
let ifAho;

console.log("では今から、3の倍数と3が付く数字の時にあほになります。いきまーす。");

let length = prompt("何番まで言いますか？");

for(let i = 0; i < length; i++){
    if(number % 3 == 0 || String(number).includes("3")){
        ifAho = true;
    } else {
        ifAho = false
    }

    if (ifAho == true){
        script = beAho(number);
    } else {
        script = String(number);
    }

    console.log(script);
    number ++;
}

function beAho(num){
    let x = "";

    for(let i = 0; i < String(num).length; i++){
        if(String(num).charAt(i) == 1 && i != String(num).length -1){
            x = x + hurigana[String(num).length - i + 9];
        }else{
            x = x + hurigana[String(num).charAt(i)] + hurigana[String(num).length - i + 9];
        }
    }
    return x;
}