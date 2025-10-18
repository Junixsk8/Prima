function irParaCarta() { window.location.href="carta.html"; }

document.addEventListener('DOMContentLoaded',()=>{
    const audio=document.getElementById('bg-music');
    if(audio){ audio.play().catch(()=>{ 
        document.body.addEventListener('click',()=>{ audio.play(); },{once:true}); 
    }); }

    // corações flutuantes
    setInterval(()=>{
        const c=document.createElement('div');
        c.className='coracao'; c.innerHTML='💖';
        c.style.left=Math.random()*100+'vw';
        c.style.animationDuration=5+Math.random()*3+'s';
        document.body.appendChild(c);
        setTimeout(()=>c.remove(),8000);
    },500);
});
