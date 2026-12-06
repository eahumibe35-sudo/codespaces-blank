console.log("Crimson Studios Loaded");

const observer = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }else{

            entry.target.classList.remove("show");

        }

    });

},
{
    threshold:0.3
}

);

document
.querySelectorAll(".reveal")
.forEach((element)=>{

    observer.observe(element);

});
const counters =
document.querySelectorAll(".counter");

const countObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.dataset.target;

let count = 0;

const increment =
target / 50;

const updateCounter = () => {

count += increment;

if(count < target){

counter.textContent =
Math.floor(count);

requestAnimationFrame(
updateCounter
);

}else{

if(target === 100){

counter.textContent =
target + "%";

}else{

counter.textContent =
target + "+";

}

}

};

updateCounter();

}

});

},
{
threshold:0.5
}

);

counters.forEach(counter=>{

countObserver.observe(counter);

});
