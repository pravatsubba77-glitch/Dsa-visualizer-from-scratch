# Dsa-visualizer-from-scratch
For our webtech project we have decided to create a dsa visualizer. I have decided to do the front end the js part . Here are the work overview and problem that i have faced and solved it

1.First data structure that i am working on **(Array)**

Array is a linear data structure that stores a collection of homogenous element in a contiguous memory location.

Task 1(Display)

I have to write the script to show all the blocks that user wants and its information
for example if the user enter 5 i have to create a five boxes and display in what position the users have decided to insert the element

Things i have decided to do for this part:
1. When the user want to insert an element and suppose the size is n there will be n+1 boxes where the last  box will be empty because the array size is fixed so one empty box will be created for inserting purpose though the original size will stay n.
2. The boxes created will contain random number between 1 to 100 and i have decided it should not contain duplicates to not confuse the user
3. User can only enter size up to 10 so the web page looks clean and not overcrowded.

Note: I can change the size max limit in future.

Problem that i have faced:

1. ==🔴Whenever i was clicking confirm after entering the size and pos, element the boxes were containing random numbers i fixed by only generating random number when the array is empty if the array is not empty the random number will be generated.==
   ==🔴SOLVED.==

Task2(Show insertion)
1. This is tricky part i have to work with animation to show how actually insertion happens in an array i have written the code in c++ for better understanding of how it works  
  Code:
```c++
#include<iostream>
using namespace std;
int size=5;
int array[100];
void enterElements()
{
    cout<<"enter the elements: "<<endl;
    for(int i=0;i<size;i++)
    {
        cin>>array[i];
    }
}
void display()
{  
    cout<<"The elements are: ";
    for(int i=0;i<size;i++)
    {
        cout<<array[i];
    }
    cout<<endl;
}
void insertion()
{
    int pos ;
    int element;
    cout<<"enter the position: "<<endl;
    cin>>pos;
    cout<<"enter the element: "<<endl;
    cin>>element;
    for(int i = size; i>=pos;i--)
    {
       array[i]=array[i-1];
    }
    array[pos-1]=element;
    size++;
}
int main()
{
  enterElements();
  display();
  insertion();
  display();
  return 0;
}
```
2. I have animated the shifting part by using transform:translate property what i did was i store the position and element in an object globally so i can use it in insertion function. After that i run the loop from last element index upto the position and for every iteration i have destruced the second_last and last value first i selected all the boxes with span but with no duplicate or clone span which i will discuss later which will be stored in a NodeList. After that i converted the nodeList into array and used slice() method to extract the element from the back
3. I also calculated the center position which is upto where the second element should shift so it can be in the center of last block i done it with the help of getBoundingClientRect() which contains the information of html object position and used that to calculate the del x and del y value and use set property method so that the css can use it using var
4. After that i added the shifting animation along with disappearing animation so when the second last value shift the last value is disappeared
5. Then i used the event Listener animationend so that after ending the animation i can remove all the properties associated with them which will reduce unnecessary error with the calcultion of the center position  

Problems i faced:

1. ==🔴After displaying the blocks i added the start button to start the visualizer but the problem was i created the start button inside the display function as it should only be created after the display function so how do i add event listener the solution was really simple. I used the concept called ***event*** ***bubbling*** it is a mechanism in javaScript in which an event triggered on an innerHTML element propagates upward through its parent elements ,all the way to the document. So i just added a eventlisterner to the parent div and after checking event. Target = to the child id the problem was Solved.== 
2. ==🔴The next problem was i wanted to add a clone span to the box div but was giving me an error later i found that i cant add a span clone to a span i have to first access its parent element that append child and the problem was SOLVED.==
3. ==🔴Next problem i faced was the loop was executing instantly so i used asynchronous programming concept called async await and promises async make the function return a promise ,Promise is Js object that represents the eventual result of an asynchronous operation and await for the promise to settle with this i made each animation to finished first then start the next iteration ProblemSOLVED.==
