
window.onload=function()
{
    let fullwidth=this.document.getElementById('slider').offsetWidth;
    let totalCount=(fullwidth/1480)-1;
    let maxSlides=Math. floor(totalCount);
    let lastSlide=totalCount-maxSlides;
    let currentSlide=0;
    this.document.getElementById("swipe-left").addEventListener("click",function(){
        if(currentSlide>=1 && currentSlide!=totalCount)
        {
            currentSlide--;
        }
        else if(currentSlide==totalCount && lastSlide!==0)
        {
            currentSlide-=lastSlide;
        }
        document.getElementById("slider").style.marginLeft=-(currentSlide*1448)+"px";
        console.log(currentSlide,totalCount,lastSlide);
    });

    this.document.getElementById("swipe-right").addEventListener("click",function(){
        if(currentSlide,maxSlides)
        {
            currentSlide++;
        }
        else if(currentSlide==maxSlide && lastSlide!==0)
        {
            currentSlide+=lastSlide;
        }
        document.getElementById("slider").style.marginLeft=-(currentSlide*1448)+"px";
        console.log(currentSlide,totalCount,lastSlide);
    });
}