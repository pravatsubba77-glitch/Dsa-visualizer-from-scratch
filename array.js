const info_array=
 {
 position:0,
 element:0

 };
const button = document.getElementById('confirm');
button.addEventListener("click",display);
let trackin_array=[];
const visualizer_display = document.querySelector('.visualizer_display')
const visualizer_button = document.querySelector('.visualizer_start_button')
const visualizer_info = document.querySelector('.visualizer_info')
visualizer_button.addEventListener("click",(Event)=>
{
    if(Event.target.id=='Start_animation')
    {
        insertion();
    }
})
function uniqueNumber(size)
{
    const uniquenumber=new Set();
    while(uniquenumber.size<size)
    {
        const randomNumber = Math.floor(Math.random()*100)+1;
        uniquenumber.add(randomNumber);
    }
       return[...uniquenumber];
}
function display()
{   
    const size = parseInt(document.getElementById('size').value,10);
    const pos = parseInt(document.getElementById('pos').value,10);
    const element =parseInt(document.getElementById('element').value,10) ;
    if(isNaN(size)||isNaN(pos)||isNaN(element))
    {
        return;
    }
    info_array.position=pos;
    info_array.element=element
    visualizer_display.innerHTML='';
    visualizer_info.innerHTML='';
    visualizer_button.innerHTML='';
    if(trackin_array.length!=size)
    {
        trackin_array=uniqueNumber(size);
    }
    for(let i=0; i<=trackin_array.length+1;i++)
    {   
        const box = document.createElement('div');
        box.classList.add('boxes');
        const span = document.createElement('span');
        span.textContent = trackin_array[i]
        box.appendChild(span)
        visualizer_display.appendChild(box);
    }
    const pos_info=document.createElement('p');
    const element_info=document.createElement('p');
    pos_info.textContent=`the index is: ${pos}`;
    element_info.textContent=`the element that you want to insert is: ${element}`;
    visualizer_info.appendChild(pos_info)
    visualizer_info.appendChild(element_info)
    const start_button = document.createElement('button');
    start_button.id="Start_animation";
    start_button.textContent="Start";
    visualizer_button.appendChild(start_button);
    
}
async function insertion()
{ 
  const pos = info_array.position;
  console.log(pos);
  let negative_index=-3;
  const number_animation = document.querySelectorAll('.boxes span:not(.clone_span)');
for(let i=trackin_array.length-1;i>=pos;i--)
{
    const [second_last,last]=[...number_animation].slice(negative_index)
    const clone=second_last.cloneNode(true);
    clone.classList.add('clone_span');
    second_last.parentElement.appendChild(clone)
    const record_last=last.getBoundingClientRect();
    const record_second=second_last.parentElement.getBoundingClientRect();
    const last_centerX=record_last.left+(record_last.width/2);
    const last_centerY=record_last.top+(record_last.height/2);
    const secondLast_centerX=record_second.left+(record_second.width/2);
    const secondLast_centerY=record_second.top+(record_second.height/2);
    const deltaX=last_centerX-secondLast_centerX;
    const deltaY=last_centerY-secondLast_centerY;
    second_last.style.setProperty('--dx',`${deltaX}px`);
    second_last.style.setProperty('--dy',`${deltaY}px`);
    second_last.classList.add('number_animations')
    last.classList.add('disappearing_animation')
    await new Promise((resolve)=>
    {
      second_last.addEventListener('animationend',()=>{
      last.textContent=second_last.textContent;
      second_last.classList.remove('number_animations');
      second_last.style.removeProperty('--dx');
      second_last.style.removeProperty('--dy');
      last.classList.remove('disappearing_animation')
      clone.remove();
      resolve();
    },{once:true});
    });
    negative_index=-(Math.abs(negative_index)+1)
}
} 
   
   
    
   

  
  
  

