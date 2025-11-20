
const dropdownSelect=document.querySelectorAll(".drops-downs select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");
let  moneyRate=83.70;

 for (let select of dropdownSelect){
    for(currCode in countryList ){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
           newOption.selected="selected";
        }else if( select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);

    }
    select.addEventListener("change",(evt)=>{
        upadateflag(evt.target);
    });
 }


 const upadateflag=(element)=>{
    let currCode=element.value;
    let countrycode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img= element.parentElement.querySelector("img");
    img.src=newSrc;
 };

 btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    const amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==="" || amtVal<=0){
      amtVal=1;
      amount.value="1";
      
    }
    msg.innerText=`${amtVal} USD=${moneyRate*amtVal} INR`;
 });
