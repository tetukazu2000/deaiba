(() => {

const $take = document.querySelector('[data-take]');
const $ani = $take.getElementsByTagName('a');


const aniLen = $ani.length
for(index = 0;index < aniLen;index++){
$ani[index].addEventListener("click",(e) => clickHandler(e));
}

const clickHandler = (e) => {
    e.preventDefault();
    
    const $target = e.currentTarget;

    const $content = $target.nextElementSibling;
    const $change = $target.parentElement;
    
    if($content.style.display === "block"){
        $content.style.display = "none";
        $change.classList.remove("show")
        $change.classList.add("back");
    }else{
        $content.style.display = "block";
        $change.classList.remove("back")
        $change.classList.add("show");
    }

};




})();