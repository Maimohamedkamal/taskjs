

// var num= +window.prompt('inter num to print')

// window.alert(num)

//********************************************** */

// var num= +window.prompt('inter num ')

// if(num%3==0 && num%4==0){
// window.alert('yes')
// }
// else{
//     window.alert('no')
// }

// *****************************************************/
// var num1=+window.prompt('inter num1')
// var num2=+window.prompt('inter num2')
// if(num1>num2){
//     window.prompt('num1 is max ='+num1)
// }else if(num2>num1){
//  window.alert('num2 is max ='+num2)

// }else{
//     console.alert('num1 =num2' + num1)
// }


//********************************************************************** */



// var num= +window.prompt('inter num to check')
// if(num<0){
//     window.alert('negative ')
// }else{
//     window.alert('positive')
// }

//***************************************************************************** */

// var num1=+window.prompt('inter num1')
// var num2=+window.prompt('inter num2')
// var num3=+window.prompt('inter num3')
// if(num1>num2&&num1>num3){
//     window.alert('num1 is max = ' + num1)
// }
// else if(num2>num1&&num2>num3 ){
//     window.alert('num2 is max = ' + num2)

// }
// else if(num3>num1&&num3>num2){
//     window.alert('num3 is max = ' + num3)
   
// }

// else{
//     window.alert('num1=num2=num3= '+num1)
// }

//  if(num1<num2&& num1<num3){
//     window.alert('num1 is min' +num1)
// }
//  if(num2<num1&& num2<num3){
//     window.alert('num2 is min' +num2)
// }
//  if(num3<num2&& num3<num1){
//     window.alert('num3 is min' +num3)
// }


//******************************************************************** */

// var num=+window.prompt('enter integer number to check')

// if(num>0){
// if(num%2==0){
//     console.log('even number')
// }else{
//     console.log('odd number')
// }
// }else{
//     console.log('enter integer number please ')
// }
/************************************************** */
// var char=window.prompt('inter character to check')

// if(char=="e"||char=="o"||char=="u"||char=="i"||char=="a"){
//    window.alert('vowel')
// }else{
//    window.alert('Consonant')
// }
//****************************************************************** */

// var num= +window.prompt('inter num')
// for(var i=1;i<=num;i++){
//     console.log(i)
//     window.alert(i)
// }
//********************************************************************* */

// var num=+ window.prompt('inter num')
// for(var i=1;i<=12;i++){
//     window.alert(num*i)
//     console.log( num +'*'+i + '=' + num*i)
// }
//************************************************ */
// var num=window.prompt('inter num')
// var power=window.prompt('inter power')
// window.alert(num**power)
//***************************************************** */



// var markSub1=+ window.prompt('inter  markSub1')
// var markSub2=+ window.prompt('inter  markSub2')
// var markSub3=+ window.prompt('inter  markSub3')
// var markSub4=+ window.prompt('inter  markSub4')
// var markSub5=+ window.prompt('inter  markSub5')

// var totalMarks=markSub1+markSub2+markSub3+markSub4+markSub5
// var AverageMarks=totalMarks/5
// var Percentage=(AverageMarks)*100/100
// console.log('totalMarks = '+ totalMarks)
// console.log('AverageMarks = '+ AverageMarks)
// console.log('Percentage = '+ AverageMarks+'%')
//**************************************************** */

// function Marks(markSub1,markSub2,markSub3,markSub4,markSub5){
// var totalMarks=markSub1+markSub2+markSub3+markSub4+markSub5
// var AverageMarks=totalMarks/5
// var AverageMarks=(AverageMarks)*100/100
// console.log('totalMarks = '+ totalMarks)
// console.log('AverageMarks = '+ AverageMarks)
// console.log('AverageMarks = '+ AverageMarks+'%')
// }
// Marks(90,80,60,44,89)
// Marks(56,78,89,73,46)

//************************ */

// var numOfMonth=+window.prompt('inter num')
// if(numOfMonth==4||numOfMonth==6||numOfMonth==9||numOfMonth==11){
//     console.log('30 day')
// }else if(numOfMonth==2){
//     console.log('28 day')
// }else{
//     console.log('31 day')
// }

//*************************************** */



// function Marks(markSub1,markSub2,markSub3,markSub4,markSub5){
// var totalMarks=markSub1+markSub2+markSub3+markSub4+markSub5
// var AverageMarks=totalMarks/5
// var Percentage=(AverageMarks)*100/100
// console.log('totalMarks = '+ totalMarks)
// console.log('AverageMarks = '+ AverageMarks)
// console.log('Percentage = '+ Percentage+'%')
// if(Percentage>=90){
//     console.log('Grade A')
// }
// else if(Percentage>=80){
//     console.log('Grade B')
// }
// else if(Percentage>=70){
//     console.log('Grade C')
// }
// else if(Percentage>=60){
//     console.log('Grade D')
// }
// else if(Percentage>=40){
//     console.log('Grade E')
// }
// else if(Percentage<40){
//     console.log('Grade F')
// }

// }
// Marks(90,80,60,44,89)
// Marks(56,78,89,73,46)



//******************************* */
//using switch


// var monthNumber=window.prompt('inter num of month')
// switch(true){
//     case(monthNumber==4||monthNumber==6||monthNumber==9||monthNumber==11):
//     {
//         console.log('30')
//         break;
//     }case(monthNumber==2):
//     {
//         console.log('28')
//         break;
//     }
//     default:
//         {
//         console.log('31')
//     }

// }

//************************************************** */
// var character=window.prompt('inter character')
// switch(true){
//     case(character=='a'||character=='o'||character=='e'||character=='i'||character=='u'):
//     {
//         console.log('vowel')
//         break;
    
//     }
//     default:
//         {
//         console.log('consonant')
//     }

// }
//********************************************** */



// var num1=window.prompt('inter num1')
// var num2=window.prompt('inter num2')
// switch(num1>num2){
// case true:
//     {
//         console.log('num1 is max = '+ num1)
//     }
//     default:{
//         console.log('num2 is max = '+ num2 )
//     }

// }

//*********************************************************************


// var num=window.prompt('inter num')
// switch(num%2==0){
// case true:
//     {
//         console.log('num is even')
//         break
//     }
//     default:{
//         console.log('num is odd' )
//     }

// }

//******************************************************** */


// var num=window.prompt('inter number to check')
// switch(true){
//     case(num>0):{
//         console.log('num is positive')
//         break
//     }
//     case(num<0):{
//         console.log('num is negative')
//         break
//     }
//     default:
//         {
//             console.log('num is zero')
//         }
// }

//**************************************************** */


// var num1=+window.prompt('inter num 1')
// var operator=window.prompt('inter operator')

// var num2=+window.prompt('inter num 2')

// switch(operator){
// case '+':
//     {
//         console.log(num1+num2)
//         break
//     }
// case '-':
//     {
//         console.log(num1-num2)
//         break
//     }
// case '*':
//     {
//         console.log(num1*num2)
//         break
//     }
// case '/':
//     {
//         console.log(num1/num2)
//         break
//     }
// case '%':
//     {
//         console.log(num1%num2)
//         break
//     }
// default:
//     {
//         console.log('tray again')
//     }

// }


