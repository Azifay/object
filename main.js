let bankSchet = {
    code: 246801,
    balance: 100000
}


let summa = +prompt('Yechadigon pulli kirgaz')
let cod = alert(`codni eslab qol ${bankSchet.code}`)
let javob = prompt(`codni kirgaz`)


if(javob == bankSchet.code){
     if(bankSchet.balance > summa ){
      
    alert(`hisobingizdan ${summa} yechib olindi
hisobingizda ${bankSchet.balance - summa} pul qoldi`)
    console.log(`hisobingizdan ${summa} yechib olindi`)
    console.log(`hisobingizda ${bankSchet.balance - summa} pul qoldi`)

     }

    else if (bankSchet.balance == 0){

    alert(`Balansda 0 somga teng`)
    console.log(`Balansda 0 som bor`)

     }
    else{
    alert(`balansda mablag' yetarli emas`)
    console.log(`balansda mablag' yetarli emas`)
    }
}

else{
    alert(`cod notogri terildi`)
    console.log(`cod notogri terildi`)
}