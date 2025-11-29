
const getColor= ()=>{
        const randomnumber=Math.floor(Math.random()*16777215);
        const randomColor="#"+randomnumber.toString(16);
        // console.log(randomnumber,randomColor);
        document.body.style.backgroundColor=randomColor;
        document.getElementById("hh").innerText=randomColor;
        navigator.clipboard.writeText(randomColor);
    
    }
    document.getElementById("btn").addEventListener(
            "click",
            getColor
        )
        getColor  
//         let btn=document.getElementById("#btn");                        
// btn.addEventListener("click",getColor(no,co){
    
//      no=Math.floor(Math.random()*16777215)
//      co="#"+no.toString(16)
//     document.body.style.backgroundColor=co 
// })