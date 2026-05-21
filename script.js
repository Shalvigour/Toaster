
function createToaster(config){
    return function(message){
        let parent = document.querySelector(".parent");
        let child = document.createElement("div");
        child.className = `toaster ${config.theme==="dark"?"bg-black text-white":"bg-white text-black"} px-6 py-3 rounded shadow-lg pointer-events-none`;
        child.innerText = message;
        if(config.positionY==="top"){
            parent.appendChild(child);
        }else{
            parent.prepend(child);
        }

        if(config.positionX !== "left" || config.positionY !== "top"){
            parent.className += ` ${config.positionX==="right"?"right-5":"left-5"} ${config.positionY==="top"?"top-5":"bottom-5"}`;
        }

        setTimeout(()=>{
            parent.removeChild(child);
        },config.duration*1000);
    };
};


let toaster = createToaster({
    positionX:"right",
    positionY:"top",
    theme:"dark",
    duration:3
});


toaster("This is a toaster message");
setTimeout(()=>{
    toaster("This is toaster message 2");
},2000);