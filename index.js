// Method-1
// document.querySelectorAll('.drum').addEventListener('click',handleClick)

// function handleClick(){
//     alert('I have got clicked')
// }

// Method-2
// numberOfButtons=document.querySelectorAll('.drum').length
// for (var i=0;i<numberOfButtons;i++){
//     document.querySelectorAll('.drum')[i].addEventListener('click',function()
// {
//     var audio=new Audio('./sounds/tom-1.mp3');
//     audio.play();
// })
// }



// Method-3
// Listen to keyboard events  by keyboard


//     document.addEventListener('keydown',function(event){
//     var key =event.key //which key get clicked
       
//     var SoundDict={
//         'w':'./sounds/tom-1.mp3',
          
//         'a': './sounds/tom-2.mp3',
//         's': './sounds/tom-3.mp3',
//         'd': './sounds/snare.mp3',
//         'j': './sounds/kick-bass.mp3',
//         'k': './sounds/crash.mp3',
//         'l':'./sounds/tom-4.mp3'

//     }
//     if(SoundDict[key]){
//         new Audio(SoundDict[key]).play()
//     }
// }
    //  buttonAnimation(key)
// )

//Method-4
numberofButtons=document.querySelectorAll('.drum').length
for (var i=0;i<numberofButtons;i++){
    document.querySelectorAll('.drum')[i].addEventListener('click',function(){
        var buttoninnerHTML=this.innerHTML
        buttonAnination(buttoninnerHTML)
        switch(buttoninnerHTML){
            case 'w':
                new Audio('./sounds/tom-1.mp3').play();
                break;

            case 'a':
                new Audio('./sounds/tom-2.mp3').play();
                break;

            case 's':
                new Audio('./sounds/tom-3.mp3').play();
                break;
            case 'd':
                new Audio('./sounds/snare.mp3').play();
                break;
            case 'j':
                new Audio('./sounds/kick-bass.mp3').play();
                break;
            case 'k':
                new Audio('./sounds/crash.mp3').play();
                break;
            case 'l':
                new Audio('./sounds/tom-4.mp3').play();
                break;
            default:
                console.log('Wrong One!')
                
        }
    })
}
function buttonAnination(currentKey){
   var activeButton=document.querySelector("."+currentKey)
    activeButton.classList.add('pressed')
    setTimeout(function(){
        activeButton.classList.remove('pressed')
    },100)

}